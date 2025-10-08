import React from "react";
import { Text, View } from "react-native";

const HighestIncomeChart = ({ transactions }: any) => {
    const incomes = transactions.filter((t: any) => t.type === "income");

    if (!incomes.length)
        return (
            <View style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 5,
                elevation: 3,
            }}>
                <Text style={{ color: "#999", fontStyle: "italic" }}>Sem receitas registradas</Text>
            </View>
        );

    const highest = incomes.reduce((max: any, t: any) =>
        t.amount > max.amount ? t : max
    );

    return (
        <View style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 3,
        }}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>Maior Receita</Text>
            <Text style={{ fontSize: 16 }}>Origem: {highest.category}</Text>
            <Text style={{ fontSize: 20, fontWeight: "700", color: "#2ECC71" }}>
                R$ {highest.amount.toFixed(2)}
            </Text>
        </View>
    );
};

export default HighestIncomeChart;
