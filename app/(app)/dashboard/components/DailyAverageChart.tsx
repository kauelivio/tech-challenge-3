import React from "react";
import { Text, View } from "react-native";

const DailyAverageChart = ({ transactions }: any) => {
    const expenses = transactions.filter((t: any) => t.type === "expense");
    if (!expenses.length)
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
                <Text style={{ color: "#999", fontStyle: "italic" }}>Sem despesas para calcular média</Text>
            </View>
        );

    const total = expenses.reduce((sum: number, t: any) => sum + Number(t.amount), 0);
    const days = new Set(expenses.map((t: any) => new Date(t.createdAt).toDateString())).size;
    const avg = total / days;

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
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>Média Diária de Gastos</Text>
            <Text style={{ fontSize: 16, fontWeight: "600" }}>R$ {avg.toFixed(2)} / dia</Text>
        </View>
    );
};

export default DailyAverageChart;
