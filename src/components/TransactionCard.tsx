import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Transaction } from '../contexts/TransactionsContext';
import { formatCurrency } from '../utils/formatCurrency';

type Props = {
    transaction: Transaction;
    onPress?: () => void;
};

export const TransactionCard = ({ transaction, onPress }: Props) => {
    const isExpense = transaction.type === "expense";

    const createdAt =
        transaction.createdAt instanceof Date
        ? transaction.createdAt
        : new Date(transaction.createdAt?.seconds * 1000 || Date.now());

    const formattedDate = createdAt.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
    });

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                paddingVertical: 14,
                paddingHorizontal: 18,
                marginVertical: 6,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                shadowColor: "#000",
                shadowOpacity: 0.06,
                shadowRadius: 6,
                elevation: 2,
            }}
        >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View
                    style={{
                        backgroundColor: isExpense ? "rgba(231, 76, 60, 0.1)" : "rgba(46, 204, 113, 0.1)",
                        borderRadius: 12,
                        padding: 8,
                    }}
                >
                    <Feather
                        name={isExpense ? "arrow-down-left" : "arrow-up-right"}
                        size={20}
                        color={isExpense ? "#E74C3C" : "#2ECC71"}
                    />
                </View>

                <View>
                    <Text style={{ fontSize: 16, fontWeight: "600", color: "#333" }}>
                        {transaction.description}
                    </Text>
                    <Text style={{ fontSize: 13, color: "#888" }}>
                        {transaction.category} • {formattedDate}
                    </Text>
                </View>
            </View>

            <Text
                style={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: isExpense ? "#E74C3C" : "#2ECC71",
                }}
            >
                {isExpense ? "-" : "+"} {formatCurrency(transaction.amount)}
            </Text>
        </TouchableOpacity>
    );
};
