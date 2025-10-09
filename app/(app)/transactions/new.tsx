import { useAuth } from "@/src/contexts/AuthContext";
import { Transaction, useTransactions } from "@/src/contexts/TransactionsContext";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

const categories = [
    "Alimentação",
    "Transporte",
    "Saúde",
    "Lazer",
    "Educação",
    "Outros",
];

export default function TransactionFormScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { user } = useAuth();
    const { transactions, addTransaction, updateTransaction } = useTransactions();

    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");
    const [category, setCategory] = useState(categories[0]);
    const [error, setError] = useState("");
    const [receiptUri, setReceiptUri] = useState<string | null>(null);

    const resetForm = () => {
        setDescription("");
        setAmount("");
        setType("income");
        setCategory(categories[0]);
        setReceiptUri("");
        setError("");
    };

    const handlePickReceipt = async () => {
        try {

            const result = await DocumentPicker.getDocumentAsync({
                type: ["image/*"],
                copyToCacheDirectory: true,
            });

            if (result.canceled) return;

            const fileUri = result.assets[0].uri;
            setReceiptUri(fileUri);

            Alert.alert("Arquivo selecionado", "O comprovante foi carregado!");
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Não foi possível carregar o arquivo.");
        }
    };

    useEffect(() => {
        if (id) {
            const existing = transactions.find((t: any) => t.id === id);
            if (existing) {
                setDescription(existing.description);
                setAmount(formatCurrency(existing.amount));
                setType(existing.type);
                setCategory(existing.category || categories[0]);
                setReceiptUri(existing.receiptUrl || "");
            }
        } else {
            resetForm();
        }
    }, [id]);

    const formatCurrency = (value: number | string) => {
        const numericValue =
            typeof value === "number"
                ? value
                : parseFloat(value.replace(/\D/g, "")) / 100;

        if (isNaN(numericValue)) return "R$ 0,00";

        return numericValue.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    };

    const handleAmountChange = (text: string) => {
        const numeric = text.replace(/\D/g, "");
        const formatted = formatCurrency(parseFloat(numeric) / 100);
        setAmount(formatted);
    };

    const parseCurrency = (formattedValue: string): number => {
        return Number(
            formattedValue.replace(/\D/g, "")
        ) / 100;
    };

    const handleSubmit = async () => {
        setError("");

        const parsedAmount = parseCurrency(amount);

        if (!description.trim()) {
            setError("A descrição é obrigatória.");
            return;
        }

        if (isNaN(parsedAmount) || parsedAmount <= 0) {
            setError("Informe um valor válido maior que zero.");
            return;
        }

        const data: Transaction = {
            description,
            amount: parsedAmount,
            category,
            createdAt: new Date(),
            type,
            userId: user.uid,
        };

        if (receiptUri) {
            data['receiptUrl'] = receiptUri
        }

        if (id) {
            await updateTransaction(id as string, data);
            Alert.alert("Sucesso", "Transação atualizada com sucesso!");
        } else {
            await addTransaction(data);
            Alert.alert("Sucesso", "Transação adicionada com sucesso!");
            resetForm();
        }

        router.replace("/transactions");
    };

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#F9FAFB" }}
            contentContainerStyle={{ padding: 20 }}
            showsVerticalScrollIndicator={false}
        >
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: "700",
                    marginBottom: 24,
                    textAlign: "center",
                }}
            >
                {id ? "Editar Transação" : "Nova Transação"}
            </Text>

            {/* Descrição */}
            <View style={{ marginBottom: 20 }}>
                <Text style={{ fontWeight: "600", marginBottom: 6 }}>Descrição</Text>
                <TextInput
                    placeholder="Ex: Conta de luz"
                    value={description}
                    onChangeText={setDescription}
                    style={{
                        backgroundColor: "#fff",
                        borderRadius: 10,
                        padding: 12,
                        borderWidth: 1,
                        borderColor: error && !description ? "#E74C3C" : "#E5E7EB",
                        fontSize: 16,
                    }}
                />
            </View>

            {/* Valor */}
            <View style={{ marginBottom: 20 }}>
                <Text style={{ fontWeight: "600", marginBottom: 6 }}>Valor (R$)</Text>
                <TextInput
                    placeholder="R$ 0,00"
                    keyboardType="numeric"
                    value={amount}
                    onChangeText={handleAmountChange}
                    style={{
                        backgroundColor: "#fff",
                        borderRadius: 10,
                        padding: 12,
                        borderWidth: 1,
                        borderColor:
                            error && (!amount || parseCurrency(amount) <= 0)
                                ? "#E74C3C"
                                : "#E5E7EB",
                        fontSize: 16,
                    }}
                />
                {error && (!amount || parseCurrency(amount) <= 0) && (
                    <Text style={{ color: "#E74C3C", marginTop: 6, fontSize: 13 }}>
                        {error}
                    </Text>
                )}
            </View>

            {/* Categoria */}
            <View style={{ marginBottom: 20 }}>
                <Text style={{ fontWeight: "600", marginBottom: 6 }}>Categoria</Text>
                <View
                    style={{
                        backgroundColor: "#fff",
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: "#E5E7EB",
                    }}
                >
                    <Picker selectedValue={category} onValueChange={setCategory}>
                        {categories.map((cat) => (
                            <Picker.Item key={cat} label={cat} value={cat} />
                        ))}
                    </Picker>
                </View>
            </View>

            {/* Tipo */}
            <View style={{ marginBottom: 24 }}>
                <Text style={{ fontWeight: "600", marginBottom: 6 }}>Tipo</Text>
                <View style={{ flexDirection: "row", gap: 10 }}>
                    {["income", "expense"].map((t) => (
                        <TouchableOpacity
                            key={t}
                            onPress={() => setType(t as "income" | "expense")}
                            style={{
                                flex: 1,
                                padding: 14,
                                borderRadius: 10,
                                backgroundColor:
                                    type === t
                                        ? t === "income"
                                            ? "#2ECC71"
                                            : "#E74C3C"
                                        : "#F3F4F6",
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
            </View>

            <View style={{ marginBottom: 24 }}>
                <Text style={{ fontWeight: "600", marginBottom: 6 }}>Comprovante</Text>

                {receiptUri && (
                    <Image
                        source={{ uri: receiptUri }}
                        style={{
                            width: "100%",
                            height: 200,
                            borderRadius: 10,
                            borderWidth: 1,
                            borderColor: "#ddd",
                            marginBottom: 24
                        }}
                        resizeMode="contain"
                    />
                )}
                <TouchableOpacity
                    onPress={handlePickReceipt}
                    style={{
                        backgroundColor: "#2563EB",
                        paddingVertical: 14,
                        borderRadius: 10,
                        alignItems: "center",
                    }}
                >
                    <Text style={{ color: "#fff", fontWeight: "600", fontSize: 15 }}>
                        Selecionar Comprovante
                    </Text>
                </TouchableOpacity>
            </View>

            {/* <View style={{ padding: 20 }}>
                <Button title="Escolher comprovante" onPress={pickReceipt} />
                {receiptUri && (

                )}
            </View> */}

            {/* Botão de ação */}
            <TouchableOpacity
                onPress={handleSubmit}
                style={{
                    backgroundColor: "#2563EB",
                    paddingVertical: 14,
                    borderRadius: 10,
                    alignItems: "center",
                    marginTop: 10,
                }}
            >
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}>
                    {id ? "Salvar Alterações" : "Adicionar Transação"}
                </Text>
            </TouchableOpacity>

            {/* Botão de limpar */}
            {!id && (
                <TouchableOpacity
                    onPress={resetForm}
                    style={{
                        backgroundColor: "#E5E7EB",
                        paddingVertical: 14,
                        borderRadius: 10,
                        alignItems: "center",
                        marginTop: 10,
                    }}
                >
                    <Text style={{ color: "#374151", fontWeight: "600", fontSize: 15 }}>
                        Limpar Campos
                    </Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}
