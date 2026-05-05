import React from "react";
import { SafeAreaView, View } from "react-native";
import styled, { ThemeProvider } from "styled-components/native";

/* =========================
   1️⃣ THEME
========================= */
const theme = {
  colors: {
    primary: "#4F46E5",
    secondary: "#06B6D4",
    text: "#111827",
    textLight: "#6B7280",
    background: "#F9FAFB",
    card: "#FFFFFF",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  radius: {
    sm: 8,
    md: 16,
    lg: 24,
  },

  typography: {
    h1: 32,
    h2: 24,
    body: 16,
    caption: 12,
  },
};

/* =========================
   2️⃣ TYPOGRAPHY
========================= */
const H1 = styled.Text`
  font-size: ${({ theme }) => theme.typography.h1}px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: bold;
`;

const H2 = styled.Text`
  font-size: ${({ theme }) => theme.typography.h2}px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;

const Body = styled.Text`
  font-size: ${({ theme }) => theme.typography.body}px;
  color: ${({ theme }) => theme.colors.textLight};
`;

const Caption = styled.Text`
  font-size: ${({ theme }) => theme.typography.caption}px;
  color: ${({ theme }) => theme.colors.textLight};
`;

/* =========================
   3️⃣ BUTTON
========================= */
const ButtonContainer = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md}px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
  align-items: center;
  margin-top: 16px;
`;

const ButtonText = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 16px;
`;

/* =========================
   4️⃣ CARD com $spacing
========================= */
const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  margin: ${({ $spacing = 0 }) => $spacing}px;

  shadow-color: #000;
  shadow-opacity: 0.1;
  shadow-radius: 10px;
  elevation: 3;
`;

/* =========================
   5️⃣ APP
========================= */
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
        <View style={{ padding: 16 }}>
          <H1>Design de sistema</H1>
          <H2>Styled Components Native</H2>

          <Card $spacing={16}>
            <Body>Card</Body>
            <Caption>prop especial: $spacing</Caption>
          </Card>

          <ButtonContainer onPress={() => alert("Funcionou!")}>
            <ButtonText>Clique aqui</ButtonText>
          </ButtonContainer>
        </View>
      </SafeAreaView>
    </ThemeProvider>
  );
}
