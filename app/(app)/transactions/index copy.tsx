import { TransactionCard } from "@/src/components/TransactionCard";
import { useTransactions } from "@/src/contexts/TransactionsContext";
import { Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Modal, Platform, Pressable, Text, TouchableOpacity, View } from "react-native";

const categories = [
    "Alimentação",
    "Transporte",
    "Saúde",
    "Lazer",
    "Educação",
    "Outros",
];

export default function TransactionsListScreen() {
    const router = useRouter();
    const { transactions, fetchTransactions, hasMore, loading } = useTransactions();
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [dateModalVisible, setDateModalVisible] = useState(false);
    const [categoryModalVisible, setCategoryModalVisible] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState<
        "start" | "end" | null
    >(null);

    useEffect(() => {
        fetchTransactions({}, true);
    }, []);

    const fetchMoreTransactions = () => {
        fetchTransactions({
            type: selectedType || undefined,
            category: selectedCategory || undefined,
            startDate: startDate || undefined,
            endDate: endDate || undefined,
        }, false);
    }

    useEffect(() => {
        fetchTransactions({
            type: selectedType || undefined,
            category: selectedCategory || undefined,
            startDate: startDate || undefined,
            endDate: endDate || undefined,
        }, true);
    }, [selectedType, selectedCategory, startDate, endDate]);

    return (
        <View style={{ flex: 1, backgroundColor: "#F5F6FA", padding: 16 }}>
            <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 16 }}>
                Minhas Transações
            </Text>
            <View
                style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
                }}
            >
                <View style={{ flexDirection: "row", flex: 1, justifyContent: "space-around" }}>
                    {["all", "income", "expense"].map((type) => (
                        <TouchableOpacity
                            key={type}
                            onPress={() => setSelectedType(type === "all" ? null : type)}
                            style={{
                                paddingVertical: 8,
                                paddingHorizontal: 16,
                                borderRadius: 20,
                                backgroundColor: selectedType === type || (type === "all" && !selectedType)
                                    ? "#2ECC71"
                                    : "#e0e0e0",
                            }}
                        >
                            <Text style={{
                                color: selectedType === type || (type === "all" && !selectedType)
                                    ? "#fff"
                                    : "#333"
                            }}>
                                {type === "all" ? "Todas" : type === "income" ? "Entradas" : "Saídas"}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                
            </View>

            {/* --- Botões para filtros extras --- */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 12,
                }}
            >
                <TouchableOpacity
                    onPress={() => setCategoryModalVisible(true)}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: "#fff",
                        padding: 10,
                        borderRadius: 12,
                        flex: 1,
                        marginRight: 8,
                        shadowColor: "#000",
                        shadowOpacity: 0.05,
                        shadowRadius: 4,
                        elevation: 1,
                    }}
                >
                    <Feather name="tag" size={16} color="#2ECC71" />
                    <Text style={{ marginLeft: 8, color: "#333" }}>
                        {selectedCategory || "Categoria"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setDateModalVisible(true)}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: "#fff",
                        padding: 10,
                        borderRadius: 12,
                        flex: 1,
                        shadowColor: "#000",
                        shadowOpacity: 0.05,
                        shadowRadius: 4,
                        elevation: 1,
                    }}
                >
                    <Feather name="calendar" size={16} color="#2ECC71" />
                    <Text style={{ marginLeft: 8, color: "#333" }}>
                        {startDate && endDate
                            ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                            : "Período"}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* --- Modal de categoria --- */}
            <Modal visible={categoryModalVisible} transparent animationType="fade">
                <View
                    style={{
                        flex: 1,
                        backgroundColor: "rgba(0,0,0,0.4)",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <View
                        style={{
                            backgroundColor: "#fff",
                            borderRadius: 16,
                            width: "80%",
                            padding: 20,
                        }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 16 }}>
                            Selecione uma categoria
                        </Text>
                        {categories.map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                onPress={() => {
                                    setSelectedCategory(cat);
                                    setCategoryModalVisible(false);
                                }}
                                style={{
                                    paddingVertical: 8,
                                }}
                            >
                                <Text
                                    style={{
                                        color: selectedCategory === cat ? "#2ECC71" : "#333",
                                        fontWeight: selectedCategory === cat ? "700" : "500",
                                    }}
                                >
                                    {cat}
                                </Text>
                            </TouchableOpacity>
                        ))}
                        <Pressable onPress={() => setCategoryModalVisible(false)}>
                            <Text
                                style={{
                                    marginTop: 16,
                                    textAlign: "right",
                                    color: "#E74C3C",
                                    fontWeight: "500",
                                }}
                            >
                                Cancelar
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>

            {/* --- Modal de data --- */}
            <Modal visible={dateModalVisible} transparent animationType="fade">
                <View
                    style={{
                        flex: 1,
                        backgroundColor: "rgba(0,0,0,0.4)",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <View
                        style={{
                            backgroundColor: "#fff",
                            borderRadius: 16,
                            width: "85%",
                            padding: 20,
                        }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 16 }}>
                            Selecione o período
                        </Text>

                        <TouchableOpacity
                            onPress={() => setShowDatePicker("start")}
                            style={{
                                padding: 10,
                                borderWidth: 1,
                                borderColor: "#ddd",
                                borderRadius: 10,
                                marginBottom: 8,
                            }}
                        >
                            <Text>
                                {startDate
                                    ? `Início: ${startDate.toLocaleDateString()}`
                                    : "Selecionar data inicial"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setShowDatePicker("end")}
                            style={{
                                padding: 10,
                                borderWidth: 1,
                                borderColor: "#ddd",
                                borderRadius: 10,
                            }}
                        >
                            <Text>
                                {endDate
                                    ? `Fim: ${endDate.toLocaleDateString()}`
                                    : "Selecionar data final"}
                            </Text>
                        </TouchableOpacity>

                        {showDatePicker && (
                            <DateTimePicker
                                value={new Date()}
                                mode="date"
                                display={Platform.OS === "ios" ? "spinner" : "default"}
                                onChange={(event, selectedDate) => {
                                    if (selectedDate) {
                                        if (showDatePicker === "start") setStartDate(new Date(selectedDate.setHours(0, 0, 0, 0)));
                                        if (showDatePicker === "end") setEndDate(new Date(selectedDate.setHours(23, 59, 59, 999)));
                                    }
                                    setShowDatePicker(null);
                                }}
                            />
                        )}

                        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 16 }}
                        >
                            <Pressable
                                onPress={() => {
                                    setDateModalVisible(false);
                                    setShowDatePicker(null);
                                    setStartDate(null);
                                    setEndDate(null);
                                }}
                            >
                                <Text
                                    style={{
                                        marginTop: 16,
                                        textAlign: "right",
                                        color: "#000",
                                        fontWeight: "500",
                                    }}
                                >
                                    Limpar filtro
                                </Text>
                            </Pressable>
                            <Pressable
                                onPress={() => {
                                    setDateModalVisible(false);
                                    setShowDatePicker(null);
                                }}
                            >
                                <Text
                                    style={{
                                        marginTop: 16,
                                        textAlign: "right",
                                        color: "#E74C3C",
                                        fontWeight: "500",
                                    }}
                                >
                                    Fechar
                                </Text>
                            </Pressable>
                        </View>

                                    {/* <View style={{ flexDirection: "row", justifyContent: "space-around", marginBottom: 16 }}>
                {["all", "income", "expense"].map((type) => (
                    <TouchableOpacity
                        key={type}
                        onPress={() => setSelectedType(type === "all" ? null : type)}
                        style={{
                            paddingVertical: 8,
                            paddingHorizontal: 16,
                            borderRadius: 20,
                            backgroundColor: selectedType === type || (type === "all" && !selectedType)
                                ? "#2ECC71"
                                : "#e0e0e0",
                        }}
                    >
                        <Text style={{
                            color: selectedType === type || (type === "all" && !selectedType)
                                ? "#fff"
                                : "#333"
                        }}>
                            {type === "all" ? "Todas" : type === "income" ? "Entradas" : "Saídas"}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View> */}

                    </View>
                </View>
            </Modal>

            <FlatList
                onEndReached={fetchMoreTransactions}
                onEndReachedThreshold={0.4}
                data={transactions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TransactionCard
                        transaction={item}
                        onPress={() => router.push(`/transactions/${item.id}`)}
                    />
                )}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={() => loading ? (
                    <Text style={{
                        textAlign: "center",
                        color: "#888",
                        marginTop: 40,
                        fontSize: 16,
                    }}>
                        Carregando...
                    </Text>
                ) : !hasMore && !loading && (
                    <Text style={{
                        textAlign: "center",
                        color: "#888",
                        marginTop: 40,
                        fontSize: 16,
                    }}>
                        Fim das transações
                    </Text>
                )}
            />


            {transactions.length === 0 && (
                <Text
                    style={{
                        textAlign: "center",
                        color: "#888",
                        marginTop: 40,
                        fontSize: 16,
                    }}
                >
                    Nenhuma transação encontrada
                </Text>
            )}

            <TouchableOpacity
                onPress={() => router.replace("/transactions/new")}
                style={{
                    position: "absolute",
                    bottom: 30,
                    right: 24,
                    backgroundColor: "#4A90E2",
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    alignItems: "center",
                    justifyContent: "center",
                    elevation: 5,
                }}
            >
                <Feather name="plus" size={26} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}
