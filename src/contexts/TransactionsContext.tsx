import { db } from "@/src/api/firebase";
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    limit,
    orderBy,
    query,
    startAfter,
    Timestamp,
    updateDoc,
    where,
} from "firebase/firestore";
import React, { createContext, useContext, useRef, useState } from "react";
import { AuthContext } from "./AuthContext";

export type Transaction = {
    description: string;
    amount: number;
    category: string;
    receiptUrl?: string;
    createdAt: Date | Timestamp;
    type: string;
    userId: string;
};

export type TransactionList = Transaction & { id: string };

type TransactionsContextType = {
    transactions: TransactionList[];
    monthTransactions: TransactionList[];
    fetchTransactions: (filters?: any, reset?: boolean) => Promise<void>;
    fetchAllMonthTransactions: () => Promise<void>;
    addTransaction: (transaction: Transaction) => Promise<void>;
    updateTransaction: (id: string, data: Transaction) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    hasMore: boolean;
    loading: boolean;
};

export const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

export const TransactionsProvider = ({ children }: any) => {
    const { user } = useContext(AuthContext);
    const [transactions, setTransactions] = useState<TransactionList[]>([]);
    const [monthTransactions, setMonthTransactions] = useState<TransactionList[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const lastVisibleRef = useRef<any>(null);

    const PAGE_SIZE = 8;

    const fetchTransactions = async (
        filters?: {
            type?: string;
            category?: string;
            startDate?: Date;
            endDate?: Date;
        },
        reset: boolean = false
    ) => {
        if (!user || loading) return;

        setLoading(true);

        if (reset) {
            setTransactions([]);
        }

        let q = query(
            collection(db, "transactions"),
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc"),
            limit(PAGE_SIZE)
        );

        if (filters?.type) q = query(q, where("type", "==", filters.type));
        if (filters?.category) q = query(q, where("category", "==", filters.category));
        if (filters?.startDate && filters?.endDate) {
            q = query(
                q,
                where("createdAt", ">=", filters.startDate),
                where("createdAt", "<=", filters.endDate)
            );
        }
        
        if (!reset && lastVisibleRef.current) {
            q = query(q, startAfter(lastVisibleRef.current));
        }

        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            setHasMore(false);
            setLoading(false);
            return;
        }

        const list: any = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
            };
        });

        console.log(filters)
        console.log(reset)
        console.log(list)

        lastVisibleRef.current = snapshot.docs[snapshot.docs.length - 1];

        setTransactions((prev) => (reset ? list : [...prev, ...list]));
        setHasMore(snapshot.docs.length === PAGE_SIZE);
        setLoading(false);
    };

    const fetchAllMonthTransactions = async () => {
        if (!user || loading) return;

        setLoading(true);

        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

        console.log(startOfMonth)
        console.log(endOfMonth)

        let q = query(
            collection(db, "transactions"),
            where("userId", "==", user.uid),
            where("createdAt", ">=", startOfMonth),
            where("createdAt", "<=", endOfMonth),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        const list: any = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
            };
        });

        setMonthTransactions(list);
        setLoading(false);
    };

    const addTransaction = async (transaction: Transaction) => {
        if (!user) return;

        const docRef = await addDoc(collection(db, "transactions"), {
            ...transaction,
            userId: user.uid,
            createdAt: new Date(),
        });

        const newTransaction = { id: docRef.id, ...transaction };
        setTransactions((prev) => [newTransaction, ...prev]);
    };

    const updateTransaction = async (id: string, data: Transaction) => {
        const ref = doc(db, "transactions", id);
        await updateDoc(ref, data);
        setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
    };

    const deleteTransaction = async (id: string) => {
        await deleteDoc(doc(db, "transactions", id));
        setTransactions((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <TransactionsContext.Provider
            value={{
                transactions,
                monthTransactions,
                fetchTransactions,
                fetchAllMonthTransactions,
                addTransaction,
                updateTransaction,
                deleteTransaction,
                hasMore,
                loading,
            }}
        >
            {children}
        </TransactionsContext.Provider>
    );
};

export const useTransactions = () => {
    const context = useContext(TransactionsContext);
    if (!context) throw new Error("useTransactions must be used within a TransactionsProvider");
    return context;
};
