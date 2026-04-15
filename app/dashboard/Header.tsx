"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Overview from "./ChartBreakdown";
import Breakdown from "./TransactionList";
import Chatbot, { type Message } from "./Chatbot";

const Header = () => {
  return (
    <>
      <div className="w-full py-4 md:py-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <h1
            style={{
              fontSize: 28,
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              background: "linear-gradient(135deg, #7CAABD, #8FBC8F)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.5px",
            }}
          >
            FinTrack AI
          </h1>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "#7CAABD",
              border: "1px solid #7CAABD44",
              background: "#7CAABD11",
              borderRadius: 4,
              padding: "2px 7px",
              letterSpacing: "0.5px",
              verticalAlign: "middle",
            }}
          >
            DEMO
          </span>
        </div>
        <p style={{ fontSize: 13, color: "#8B949E", margin: 0 }}>
          AI-powered personal finance analyzer · Powered by Claude
        </p>
      </div>
      <LabTabs />
    </>
  );
};

function LabTabs() {
  const [value, setValue] = React.useState("1");
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [msgAttempt, setMsgAttempt] = React.useState(5);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <Box
      className="w-full"
      sx={{
        width: "100%",
        typography: "body1",
        padding: 2,
        backgroundColor: "#161B22",
        borderRadius: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        marginTop: 2,
        border: "1px solid #21262D",
      }}
    >
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: "#21262D" }}>
          <TabList
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              width: "100%",
              "& .MuiTabs-indicator": {
                backgroundColor: "#7CAABD",
                height: 3,
              },
              "& .MuiTab-root": {
                color: "#8B949E",
                fontSize: { xs: "11px", sm: "13px" },
                minWidth: { xs: 80, sm: 120 },
                padding: { xs: "8px 12px", sm: "12px 16px" },
              },
            }}
          >
            <Tab
              label="Transactions"
              value="1"
              sx={{
                "&.Mui-selected": {
                  color: "#7CAABD",
                  fontWeight: "bold",
                },
                "&:hover": {
                  color: "#8FBC8F",
                  backgroundColor: "#0D1117",
                },
              }}
            />
            <Tab
              label="Chart Breakdown"
              value="2"
              sx={{
                "&.Mui-selected": {
                  color: "#7CAABD",
                  fontWeight: "bold",
                },
                "&:hover": {
                  color: "#8FBC8F",
                  backgroundColor: "#0D1117",
                },
              }}
            />
            <Tab
              label="AI Chatbot"
              value="3"
              sx={{
                "&.Mui-selected": {
                  color: "#7CAABD",
                  fontWeight: "bold",
                },
                "&:hover": {
                  color: "#8FBC8F",
                  backgroundColor: "#0D1117",
                },
              }}
            />
          </TabList>
        </Box>
        <TabPanel
          value="1"
          sx={{ backgroundColor: "#0D1117", color: "#C9D1D9" }}
        >
          <Breakdown />
        </TabPanel>
        <TabPanel
          value="2"
          sx={{ backgroundColor: "#0D1117", color: "#C9D1D9" }}
        >
          <Overview />
        </TabPanel>
        <TabPanel
          value="3"
          sx={{ backgroundColor: "#0D1117", color: "#C9D1D9" }}
        >
          <Chatbot
            messages={messages}
            setMessages={setMessages}
            msgAttempt={msgAttempt}
            setMsgAttempt={setMsgAttempt}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </TabPanel>
      </TabContext>
    </Box>
  );
}

export default Header;
