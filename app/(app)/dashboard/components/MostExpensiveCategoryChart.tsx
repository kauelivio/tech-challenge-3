import React from "react";
import { Dimensions, Text, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const MostExpensiveCategoryChart = ({ transactions }: any) => {
    const expenses = transactions.filter((t: any) => t.type === "expense");

    const grouped = expenses.reduce((acc: any, curr: any) => {
        acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
        return acc;
    }, {});

    const data = Object.entries(grouped).map(([category, value]: any, i) => ({
        name: category,
        amount: value,
        color: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"][i % 4],
        legendFontColor: "#333",
        legendFontSize: 14,
    }));

    if (!data.length)
        return (
            <View style={{ backgroundColor: "#fff", borderRadius: 16, padding: 20, marginVertical: 8 }}>
                <Text style={{ color: "#999", fontStyle: "italic" }}>Sem despesas registradas</Text>
            </View>
        );

    return (
        <View
            style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 5,
                elevation: 3,
            }}
        >
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>Gastos por Categoria</Text>
            <PieChart
                data={data.map((d) => ({
                    name: d.name,
                    population: d.amount,
                    color: d.color,
                    legendFontColor: d.legendFontColor,
                    legendFontSize: d.legendFontSize,
                }))}
                width={screenWidth - 32}
                height={200}
                chartConfig={{
                    backgroundColor: "#fff",
                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
            />
        </View>
    );
};

export default MostExpensiveCategoryChart;
