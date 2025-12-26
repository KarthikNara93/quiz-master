"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User as FirebaseUser,
  updateProfile
} from "firebase/auth"
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore"
import { auth, db } from "./firebase"
import type { User, UserRole } from "./types"
import { getFromStorage, setToStorage, removeFromStorage, STORAGE_KEYS } from "./storage"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (email: string, username: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => void
  updateUser: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Check cache first for faster loading
        const cachedUser = getFromStorage<User | null>(STORAGE_KEYS.USER, null)
        if (cachedUser && cachedUser.id === firebaseUser.uid) {
          setUser(cachedUser)
          setIsLoading(false)
          // Update in background
          updateUserFromFirestore(firebaseUser)
        } else {
          await updateUserFromFirestore(firebaseUser)
          setIsLoading(false)
        }
      } else {
        setUser(null)
        removeFromStorage(STORAGE_KEYS.USER)
        setIsLoading(false)
      }
    })

    return () => unsubscribe()
  }, [])

  const updateUserFromFirestore = async (firebaseUser: FirebaseUser) => {
    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        throw new Error("Offline")
      }
      const userDoc = await getDoc(doc(db, "users", firebaseUser.uid))
      if (userDoc.exists()) {
        const userData = userDoc.data()
        const fullUser: User = {
          id: firebaseUser.uid,
          email: firebaseUser.email!,
          username: userData.username || firebaseUser.displayName || firebaseUser.email!.split('@')[0],
          avatar: firebaseUser.photoURL || userData.avatar || undefined,
          role: userData.role || "user",
          xp: userData.xp || 0,
          level: userData.level || 1,
          totalPoints: userData.totalPoints || 0,
          streak: userData.streak || 0,
          badges: userData.badges || [],
          createdAt: userData.createdAt?.toDate() || new Date(),
          lastActive: new Date(),
        }
        setUser(fullUser)
        setToStorage(STORAGE_KEYS.USER, fullUser)
      } else {
        // Create user profile in Firestore if it doesn't exist
        const newUser: User = {
          id: firebaseUser.uid,
          email: firebaseUser.email!,
          username: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
          avatar: firebaseUser.photoURL || undefined,
          role: "user" as UserRole,
          xp: 0,
          level: 1,
          totalPoints: 0,
          streak: 0,
          badges: [],
          createdAt: new Date(),
          lastActive: new Date(),
        }
        await setDoc(doc(db, "users", firebaseUser.uid), {
          username: newUser.username,
          role: newUser.role,
          xp: newUser.xp,
          level: newUser.level,
          totalPoints: newUser.totalPoints,
          streak: newUser.streak,
          badges: newUser.badges,
          createdAt: newUser.createdAt,
          lastActive: newUser.lastActive,
        })
        setUser(newUser)
        setToStorage(STORAGE_KEYS.USER, newUser)
      }
    } catch (firestoreError) {
      console.error("Firestore error in auth state change:", firestoreError)
      // Fallback: create user with Firebase data only, but only if not already set
      if (!user || user.id !== firebaseUser.uid) {
        const fallbackUser: User = {
          id: firebaseUser.uid,
          email: firebaseUser.email!,
          username: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
          avatar: firebaseUser.photoURL || undefined,
          role: "user" as UserRole,
          xp: 0,
          level: 1,
          totalPoints: 0,
          streak: 0,
          badges: [],
          createdAt: new Date(),
          lastActive: new Date(),
        }
        setUser(fallbackUser)
        setToStorage(STORAGE_KEYS.USER, fallbackUser)
      }
    }
  }

  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Fetch user profile from Firestore
      try {
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid))
        if (userDoc.exists()) {
          const userData = userDoc.data()
          const fullUser: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email!,
            username: userData.username || firebaseUser.displayName || firebaseUser.email!.split('@')[0],
            avatar: firebaseUser.photoURL || userData.avatar || undefined,
            role: userData.role || "user",
            xp: userData.xp || 0,
            level: userData.level || 1,
            totalPoints: userData.totalPoints || 0,
            streak: userData.streak || 0,
            badges: userData.badges || [],
            createdAt: userData.createdAt?.toDate() || new Date(),
            lastActive: new Date(),
          }
          setUser(fullUser)
        } else {
          // If no profile exists, create one
          const newUser: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email!,
            username: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
            avatar: firebaseUser.photoURL || undefined,
            role: "user" as UserRole,
            xp: 0,
            level: 1,
            totalPoints: 0,
            streak: 0,
            badges: [],
            createdAt: new Date(),
            lastActive: new Date(),
          }
          await setDoc(doc(db, "users", firebaseUser.uid), {
            username: newUser.username,
            role: newUser.role,
            xp: newUser.xp,
            level: newUser.level,
            totalPoints: newUser.totalPoints,
            streak: newUser.streak,
            badges: newUser.badges,
            createdAt: newUser.createdAt,
            lastActive: newUser.lastActive,
          })
          setUser(newUser)
        }
      } catch (firestoreError) {
        console.error("Firestore error during sign in:", firestoreError)
        // Fallback: create user with default data
        const fallbackUser: User = {
          id: firebaseUser.uid,
          email: firebaseUser.email!,
          username: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
          avatar: firebaseUser.photoURL || undefined,
          role: "user" as UserRole,
          xp: 0,
          level: 1,
          totalPoints: 0,
          streak: 0,
          badges: [],
          createdAt: new Date(),
          lastActive: new Date(),
        }
        setUser(fallbackUser)
      }

      return { success: true }
    } catch (error: any) {
      let errorMessage = "Failed to sign in"
      switch (error.code) {
        case "auth/user-not-found":
          errorMessage = "No account found with this email"
          break
        case "auth/wrong-password":
          errorMessage = "Incorrect password"
          break
        case "auth/invalid-email":
          errorMessage = "Invalid email address"
          break
        case "auth/user-disabled":
          errorMessage = "This account has been disabled"
          break
      }
      return { success: false, error: errorMessage }
    }
  }

  const signUp = async (
    email: string,
    username: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Update display name
      await updateProfile(firebaseUser, { displayName: username })

      // Create user profile in Firestore
      const newUser: User = {
        id: firebaseUser.uid,
        email,
        username,
        role: "user" as UserRole,
        xp: 0,
        level: 1,
        totalPoints: 0,
        streak: 0,
        badges: [],
        createdAt: new Date(),
        lastActive: new Date(),
      }

      try {
        await setDoc(doc(db, "users", firebaseUser.uid), {
          username,
          role: newUser.role,
          xp: newUser.xp,
          level: newUser.level,
          totalPoints: newUser.totalPoints,
          streak: newUser.streak,
          badges: newUser.badges,
          createdAt: newUser.createdAt,
          lastActive: newUser.lastActive,
        })
      } catch (firestoreError) {
        console.error("Firestore error during sign up:", firestoreError)
        // Continue with sign up even if Firestore fails
      }

      // Set user state immediately
      setUser(newUser)

      return { success: true }
    } catch (error: any) {
      let errorMessage = "Failed to create account"
      switch (error.code) {
        case "auth/email-already-in-use":
          errorMessage = "An account with this email already exists"
          break
        case "auth/invalid-email":
          errorMessage = "Invalid email address"
          break
        case "auth/weak-password":
          errorMessage = "Password is too weak"
          break
      }
      return { success: false, error: errorMessage }
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return

    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    setToStorage(STORAGE_KEYS.USER, updatedUser)

    // Update Firestore
    try {
      await updateDoc(doc(db, "users", user.id), {
        username: updatedUser.username,
        role: updatedUser.role,
        xp: updatedUser.xp,
        level: updatedUser.level,
        totalPoints: updatedUser.totalPoints,
        streak: updatedUser.streak,
        badges: updatedUser.badges,
        lastActive: new Date(),
      })
    } catch (error) {
      console.error("Error updating user profile:", error)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
