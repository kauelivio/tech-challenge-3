
import { useAuth } from '@/src/contexts/AuthContext';
import { useTransactions } from '@/src/contexts/TransactionsContext';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function TransactionFormScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { user } = useAuth();
    const { transactions, addTransaction, updateTransaction } = useTransactions();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");
     
    useEffect(() => {
        console.log(id)
        setTitle("");
        setAmount("");
        setType("income");
        if (id) {
            const existing = transactions.find((t: any) => t.id === id);
            
            if (existing) {
                setTitle(existing?.description)
                setAmount(existing?.amount?.toString())
                setType(existing?.type)
            }
        }
    }, [id])
    
    const handleSubmit = async () => {
        const data = {
            description: title,
            amount: parseFloat(amount),
            category: '',
            receiptUrl: '',
            createdAt: new Date(),
            type,
            userId: user.uid
        };

        if (id) {
            await updateTransaction(id as string, data);
        } else {
            await addTransaction(data);
        }
        router.replace("/transactions");
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 20 }}>
                {id ? "Editar Transação" : "Nova Transação"}
            </Text>

            <TextInput
                placeholder="Título"
                value={title}
                onChangeText={setTitle}
                style={{
                    borderBottomWidth: 1,
                    borderColor: "#ccc",
                    marginBottom: 20,
                    fontSize: 16,
                    paddingVertical: 8,
                }}
            />

            <TextInput
                placeholder="Valor"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                style={{
                    borderBottomWidth: 1,
                    borderColor: "#ccc",
                    marginBottom: 20,
                    fontSize: 16,
                    paddingVertical: 8,
                }}
            />

            <View style={{ flexDirection: "row", marginBottom: 20, gap: 10 }}>
                {["income", "expense"].map((t) => (
                    <TouchableOpacity
                        key={t}
                        onPress={() => setType(t)}
                        style={{
                            flex: 1,
                            padding: 12,
                            borderRadius: 8,
                            backgroundColor: type === t ? (t === "income" ? "#2ECC71" : "#E74C3C") : "#eee",
                        }}
                    >
                        <Text
                            style={{
                                color: type === t ? "#fff" : "#333",
                                textAlign: "center",
                                fontWeight: "600",
                            }}
                        >
                            {t === "income" ? "Receita" : "Despesa"}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                onPress={handleSubmit}
                style={{
                    backgroundColor: "#4A90E2",
                    padding: 14,
                    borderRadius: 10,
                    alignItems: "center",
                }}
            >
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}>
                    {id ? "Salvar Alterações" : "Adicionar"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}
