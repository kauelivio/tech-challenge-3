import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const FilterControls = ({ onChange }: { onChange: (f: any) => void }) => {
  const [filters, setFilters] = useState<any>({});
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const updateFilters = (field: string, value: any) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onChange(newFilters);
  };

  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
      }}
    >
      <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 8 }}>
        Filtros
      </Text>

      <TextInput
        placeholder="Categoria"
        value={filters.category || ""}
        onChangeText={(text) => updateFilters("category", text)}
        style={{
          borderBottomWidth: 1,
          borderColor: "#ddd",
          marginBottom: 12,
          paddingVertical: 4,
        }}
      />

      <TextInput
        placeholder="Tipo (income / expense)"
        value={filters.type || ""}
        onChangeText={(text) => updateFilters("type", text)}
        style={{
          borderBottomWidth: 1,
          borderColor: "#ddd",
          marginBottom: 12,
          paddingVertical: 4,
        }}
      />

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity onPress={() => setShowStart(true)}>
          <Text style={{ color: "#007AFF" }}>
            {filters.startDate
              ? `Início: ${filters.startDate.toLocaleDateString()}`
              : "Selecionar Data Inicial"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setShowEnd(true)}>
          <Text style={{ color: "#007AFF" }}>
            {filters.endDate
              ? `Fim: ${filters.endDate.toLocaleDateString()}`
              : "Selecionar Data Final"}
          </Text>
        </TouchableOpacity>
      </View>

      {showStart && (
        <DateTimePicker
          value={filters.startDate || new Date()}
          mode="date"
          onChange={(e, date) => {
            setShowStart(false);
            if (date) updateFilters("startDate", date);
          }}
        />
      )}
      {showEnd && (
        <DateTimePicker
          value={filters.endDate || new Date()}
          mode="date"
          onChange={(e, date) => {
            setShowEnd(false);
            if (date) updateFilters("endDate", date);
          }}
        />
      )}
    </View>
  );
};

export default FilterControls;
