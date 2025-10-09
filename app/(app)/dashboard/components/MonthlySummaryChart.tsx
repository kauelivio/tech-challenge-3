import { formatCurrency } from '@/src/utils/formatCurrency';
import React, { useMemo } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const MonthlySummaryChart = ({ transactions }: { transactions: any[] }) => {
    const { income, expense } = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        let income = 0;
        let expense = 0;

        transactions.forEach((t) => {
            const createdAt = t?.createdAt?.toDate ? t.createdAt.toDate() : new Date(t.createdAt);
            if (!createdAt || isNaN(createdAt.getTime())) return;

            if (createdAt.getMonth() === currentMonth && createdAt.getFullYear() === currentYear) {
                if (t.type === "income") income += Number(t.amount || 0);
                else expense += Number(t.amount || 0);
            }
        });

        return { income, expense };
    }, [transactions]);

    const data = {
        labels: ["Receitas", "Despesas"],
        datasets: [{
            data: [income, expense],
            colors: [
                (opacity = 1) => "#2ECC71",
                (opacity = 1) => "#E74C3C"
            ]
        }],
    };

    const chartConfig = {
        backgroundGradientFrom: "#fff",
        backgroundGradientTo: "#fff",
        decimalPlaces: 2,
        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        barPercentage: 0.6,
        propsForBackgroundLines: {
            strokeWidth: 1,
            stroke: "#eee",
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Resumo do Mês Atual</Text>

            <BarChart
                style={{ borderRadius: 12, width: '90%' }}
                data={data}
                width={screenWidth - 52}
                height={240}
                fromZero
                yAxisLabel="R$"
                yAxisSuffix=""
                chartConfig={{
                    ...chartConfig,
                }}
                withCustomBarColorFromData={true}
                flatColor={true}
                showValuesOnTopOfBars
            />

            <View style={styles.summary}>
                <View style={styles.summaryItem}>
                    <Text style={styles.label}>Total de Receitas</Text>
                    <Text style={[styles.value, { color: "#2ECC71" }]}>
                        {formatCurrency(income)}
                    </Text>
                </View>
                <View style={styles.summaryItem}>
                    <Text style={styles.label}>Total de Despesas</Text>
                    <Text style={[styles.value, { color: "#E74C3C" }]}>
                        {formatCurrency(expense)}
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 16,
        color: "#111",
    },
    summary: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
        width: "100%",
    },
    summaryItem: { alignItems: "center" },
    label: { color: "#666", fontSize: 13 },
    value: { fontSize: 16, fontWeight: "700" },
});

export default MonthlySummaryChart;
