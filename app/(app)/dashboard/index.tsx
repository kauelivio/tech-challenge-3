import { useTransactions } from "@/src/contexts/TransactionsContext";
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import DailyAverageChart from "./components/DailyAverageChart";
import FinancialAnalysis from "./components/FinancialAnalysis";
import FinancialStatusCard from "./components/FinancialStatusCard";
import HighestIncomeChart from "./components/HighestIncomeChart";
import MonthlySummaryChart from "./components/MonthlySummaryChart";
import MostExpensiveCategoryChart from "./components/MostExpensiveCategoryChart";

export default function DashboardScreen() {
  const { monthTransactions, fetchAllMonthTransactions, loading } = useTransactions();

  useFocusEffect(
    useCallback(() => {
      fetchAllMonthTransactions();
    }, [])
  );

  if (!monthTransactions.length) {

  }

  return (
    loading ? (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 12, color: "#999" }}>Carregando dados...</Text>
      </View>
    ) :
    <ScrollView
      contentContainerStyle={{
        padding: 16,
        backgroundColor: "#F9FAFB",
      }}
    >
      <FinancialStatusCard transactions={monthTransactions} />
      <MostExpensiveCategoryChart transactions={monthTransactions} />
      <HighestIncomeChart transactions={monthTransactions} />
      <DailyAverageChart transactions={monthTransactions} />
      <MonthlySummaryChart transactions={monthTransactions} />
      <FinancialAnalysis transactions={monthTransactions} />
    </ScrollView>
  );
}
