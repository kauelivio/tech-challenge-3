import { Transaction } from '@/src/contexts/TransactionsContext';
import { formatCurrency } from '@/src/utils/formatCurrency';
import React, { useState } from "react";
import { Text, View } from "react-native";

const HighestIncomeChart = ({ transactions }: any) => {
    const [highest, setHighest] = useState<Transaction>();
    const incomes = transactions.filter((t: any) => t.type === "income");

    if (incomes.length) {
        let data = incomes?.reduce((max: any, t: any) =>
            t.amount > max.amount ? t : max
        );
        setHighest(data);
    }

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
            {!incomes.length ?
                <Text style={{ color: "#999", fontStyle: "italic" }}>Sem receitas registradas</Text> :
                (
                    <>
                        <Text style={{ fontSize: 16 }}>Origem: {highest?.description}</Text>
                        <Text style={{ fontSize: 20, fontWeight: "700", color: "#2ECC71" }}>
                            {formatCurrency(highest?.amount)}
                        </Text>
                    </>

                )
            }
        </View>
    );
};

export default HighestIncomeChart;
