import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
  type ChangeEvent,
} from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  IconButton,
  Typography,
  CircularProgress,
  AppBar,
  Toolbar,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Chip,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import axios, { AxiosError } from "axios";
import MessageComponent from "./components/MessageComponent";
import type {
  Message,
  ChatRequest,
  ChatResponse,
  ErrorResponse,
  ConversationMessage,
} from "./types";
import "./App.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const API_URL = "http://localhost:3001/api";

const SAMPLE_PROMPTS: string[] = [
  "Show me quarterly sales data with a chart",
  "Compare product A vs B sales with visualization",
  "Create a pie chart of market share distribution",
  "Visualize monthly revenue trends for 2024",
];

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: {
        message:
          "Hello! I'm your AI assistant powered by GPT-4. I can help you with questions and provide interactive data visualizations in JSON format. Try asking me about data trends, statistics, or request a chart!",
        charts: [],
        insights: [
          "I respond in structured JSON format",
          "I can create multiple charts in one response",
          "I provide insights along with visualizations",
        ],
      },
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (): void => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText: string = input): Promise<void> => {
    if (!messageText.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: {
        message: messageText,
        charts: [],
        insights: [],
      },
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const conversationHistory: ConversationMessage[] = messages.map(
        (msg) => ({
          role: msg.role,
          content: JSON.stringify({
            message: msg.content.message,
            charts: msg.content.charts.map((chart) => ({
              type: chart.type,
              title: chart.title,
            })),
          }),
        })
      );

      const requestData: ChatRequest = {
        message: messageText,
        conversationHistory: conversationHistory.slice(-6),
      };

      const response = await axios.post<ChatResponse>(
        `${API_URL}/chat`,
        requestData
      );

      if (response.data.success) {
        const assistantMessage: Message = {
          role: "assistant",
          content: response.data.response,
          timestamp: new Date(),
          usage: response.data.usage,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      console.error("Error:", error);

      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage: Message = {
        role: "assistant",
        content: {
          message: `Sorry, I encountered an error: ${
            axiosError.response?.data?.error ||
            axiosError.response?.data?.details ||
            axiosError.message
          }. Please make sure the backend server is running and your OpenAI API key is configured correctly.`,
          charts: [],
          insights: [
            "Check if backend server is running on port 3001",
            "Verify OpenAI API key in .env file",
            "Check browser console for detailed errors",
          ],
        },
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInput(e.target.value);
  };

  const handleSamplePrompt = (prompt: string): void => {
    setInput(prompt);
    handleSend(prompt);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <AppBar position="static" elevation={2}>
          <Toolbar>
            <SmartToyIcon sx={{ mr: 2, fontSize: 32 }} />
            <Box>
              <Typography variant="h6" component="div">
                GPT-4 Chatbot with JSON Responses
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Structured data with interactive charts
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        <Container
          maxWidth="lg"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            py: 2,
            overflow: "hidden",
          }}
        >
          {messages.length <= 2 && (
            <Paper
              elevation={1}
              sx={{
                p: 2,
                mb: 2,
                bgcolor: "primary.light",
                color: "white",
              }}
            >
              <Typography variant="subtitle2" gutterBottom>
                Try these examples:
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {SAMPLE_PROMPTS.map((prompt, index) => (
                  <Chip
                    key={index}
                    label={prompt}
                    onClick={() => handleSamplePrompt(prompt)}
                    sx={{
                      bgcolor: "white",
                      "&:hover": { bgcolor: "grey.100" },
                      cursor: "pointer",
                    }}
                    size="small"
                  />
                ))}
              </Box>
            </Paper>
          )}

          <Paper
            elevation={3}
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                flex: 1,
                overflowY: "auto",
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 3,
                bgcolor: "grey.50",
              }}
            >
              {messages.map((message, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "flex-start",
                    flexDirection:
                      message.role === "user" ? "row-reverse" : "row",
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor:
                        message.role === "user"
                          ? "primary.main"
                          : "secondary.main",
                      color: "white",
                      flexShrink: 0,
                      boxShadow: 2,
                    }}
                  >
                    {message.role === "user" ? (
                      <PersonIcon />
                    ) : (
                      <SmartToyIcon />
                    )}
                  </Box>
                  <MessageComponent message={message} />
                </Box>
              ))}

              {loading && (
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "secondary.main",
                      color: "white",
                      boxShadow: 2,
                    }}
                  >
                    <SmartToyIcon />
                  </Box>
                  <Paper sx={{ p: 2, bgcolor: "white" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <CircularProgress size={20} />
                      <Typography variant="body2" color="text.secondary">
                        Generating response...
                      </Typography>
                    </Box>
                  </Paper>
                </Box>
              )}
              <div ref={messagesEndRef} />
            </Box>

            <Divider />

            <Box
              sx={{
                p: 2,
                bgcolor: "background.paper",
              }}
            >
              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
                <TextField
                  fullWidth
                  multiline
                  maxRows={4}
                  value={input}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything... (Try requesting data visualizations!)"
                  disabled={loading}
                  variant="outlined"
                  size="medium"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "white",
                    },
                  }}
                />
                <IconButton
                  color="primary"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || loading}
                  sx={{
                    bgcolor: "primary.main",
                    color: "white",
                    width: 48,
                    height: 48,
                    "&:hover": { bgcolor: "primary.dark" },
                    "&:disabled": { bgcolor: "grey.300", color: "grey.500" },
                  }}
                >
                  <SendIcon />
                </IconButton>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
