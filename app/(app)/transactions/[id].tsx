import { useTransactions } from "@/src/contexts/TransactionsContext";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function TransactionDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { transactions, deleteTransaction } = useTransactions();

    const transaction = transactions.find((t: any) => t.id === id);

    console.log(transaction)
    console.log(transaction?.receiptUrl?.toString())


    if (!transaction) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: 16, color: "#555" }}>Transação não encontrada.</Text>
            </View>
        );
    }

    const createdAt =
        transaction.createdAt instanceof Date
            ? transaction.createdAt
            : new Date(transaction.createdAt?.seconds * 1000 || Date.now());

    const formattedDate = createdAt.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const handleDelete = async () => {
        Alert.alert(
            "Excluir Transação",
            "Tem certeza que deseja excluir esta transação?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        await deleteTransaction(id as string);
                        router.back();
                    },
                },
            ]
        );
    };

    return (
        <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 24, paddingTop: 0 }}>
            {/* HEADER */}
            <View style={{ alignItems: "center", marginTop: 40 }}>
                <Feather
                    name={transaction.type === "expense" ? "arrow-down-left" : "arrow-up-right"}
                    size={70}
                    color={transaction.type === "expense" ? "#E74C3C" : "#2ECC71"}
                />
                <Text
                    style={{
                        fontSize: 36,
                        fontWeight: "800",
                        marginTop: 10,
                        color: transaction.type === "expense" ? "#E74C3C" : "#2ECC71",
                    }}
                >
                    R$ {Number(transaction.amount).toFixed(2)}
                </Text>
                <Text style={{ fontSize: 20, fontWeight: "600", marginTop: 6 }}>
                    {transaction.description}
                </Text>
                <Text style={{ color: "#999", marginTop: 4 }}>{formattedDate}</Text>
            </View>

            {/* DETAILS */}
            <View style={{ marginTop: 40, gap: 16 }}>
                <DetailRow label="Categoria" value={transaction.category || "Não informada"} />
                <DetailRow
                    label="Tipo"
                    value={transaction.type === "income" ? "Receita" : "Despesa"}
                    color={transaction.type === "income" ? "#2ECC71" : "#E74C3C"}
                />
                {transaction.receiptUrl ? (
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 6 }}>
                            Comprovante
                        </Text>
                        <Image
                            source={{ uri: transaction.receiptUrl }}
                            style={{
                                width: "100%",
                                height: 200,
                                borderRadius: 10,
                                borderWidth: 1,
                                borderColor: "#ddd",
                            }}
                            resizeMode="contain"
                        />
                    </View>
                ) :
                    <Text style={{ fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 6 }}>
                        Sem Comprovante
                    </Text>}
            </View>

            {/* ACTION BUTTONS */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    marginTop: 32,
                    marginBottom: 40,
                }}
            >
                <TouchableOpacity
                    onPress={() => router.replace(`/transactions/new?id=${transaction.id}`)}
                    style={{
                        backgroundColor: "#4A90E2",
                        padding: 14,
                        borderRadius: 10,
                        width: "40%",
                        alignItems: "center",
                    }}
                >
                    <Feather name="edit" size={18} color="#fff" />
                    <Text style={{ color: "#fff", fontWeight: "700", marginTop: 6 }}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleDelete}
                    style={{
                        backgroundColor: "#E74C3C",
                        padding: 14,
                        borderRadius: 10,
                        width: "40%",
                        alignItems: "center",
                    }}
                >
                    <Feather name="trash-2" size={18} color="#fff" />
                    <Text style={{ color: "#fff", fontWeight: "700", marginTop: 6 }}>Excluir</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

function DetailRow({
    label,
    value,
    color = "#333",
}: {
    label: string;
    value: string;
    color?: string;
}) {
    return (
        <View
            style={{
                backgroundColor: "#f8f9fa",
                padding: 16,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: "#eee",
            }}
        >
            <Text style={{ fontSize: 14, color: "#777" }}>{label}</Text>
            <Text style={{ fontSize: 16, fontWeight: "600", color }}>{value}</Text>
        </View>
    );
}
