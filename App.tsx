import React, { useState, createContext } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LoginScreen } from "./screens/LoginScreen";
import { DashboardScreen } from "./screens/DashboardScreen";
import { SampleInputScreen } from "./screens/SampleInputScreen";
import { ConfigScreen } from "./screens/ConfigScreen";
import { ResultScreen } from "./screens/ResultScreen";
import { WizardState } from "./types";

// Simple Global State for the Wizard Flow
const defaultState: WizardState = {
  samples: [""],
  type: null,
  count: 10,
  generatedQuestions: [],
};

export const AppStateContext = createContext<{
  state: WizardState;
  setState: React.Dispatch<React.SetStateAction<WizardState>>;
}>({
  state: defaultState,
  setState: () => {},
});

const App: React.FC = () => {
  const [state, setState] = useState<WizardState>(defaultState);

  return (
    <AppStateContext.Provider value={{ state, setState }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
            <Route path="/create/step1" element={<SampleInputScreen />} />
            <Route path="/create/step2" element={<ConfigScreen />} />
            <Route path="/create/result" element={<ResultScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppStateContext.Provider>
  );
};

export default App;
