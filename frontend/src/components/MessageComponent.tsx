import type { FC } from "react";
import { Paper, Typography, Box } from "@mui/material";
import InsightsIcon from "@mui/icons-material/Lightbulb";
import ChartComponent from "./ChartComponent";
import type { Message } from "../types";

interface MessageComponentProps {
  message: Message;
}

const MessageComponent: FC<MessageComponentProps> = ({ message }) => {
  const isUser = message.role === "user";
  const { message: textMessage, charts = [], insights = [] } = message.content;

  return (
    <Box sx={{ maxWidth: "75%", width: "100%" }}>
      {/* Main Message */}
      <Paper
        elevation={2}
        sx={{
          p: 2.5,
          bgcolor: isUser ? "primary.light" : "white",
          color: isUser ? "white" : "text.primary",
          borderRadius: 2,
        }}
      >
        <Typography
          variant="body1"
          sx={{
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            lineHeight: 1.6,
          }}
        >
          {textMessage}
        </Typography>

        {/* Timestamp and Token Usage */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1.5,
            pt: 1,
            borderTop: 1,
            borderColor: isUser ? "rgba(255,255,255,0.3)" : "divider",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              opacity: 0.7,
              fontSize: "0.7rem",
            }}
          >
            {new Date(message.timestamp).toLocaleTimeString()}
          </Typography>

          {message.usage && !isUser && (
            <Typography
              variant="caption"
              sx={{
                opacity: 0.6,
                fontSize: "0.65rem",
              }}
            >
              Tokens: {message.usage.total_tokens}
            </Typography>
          )}
        </Box>
      </Paper>

      {/* Insights Section */}
      {insights && insights.length > 0 && !isUser && (
        <Paper
          elevation={1}
          sx={{
            mt: 1.5,
            p: 2,
            bgcolor: "info.light",
            borderRadius: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <InsightsIcon sx={{ fontSize: 18, color: "info.dark" }} />
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: "info.dark",
              }}
            >
              Key Insights
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            {insights.map((insight, index) => (
              <Typography
                key={index}
                variant="body2"
                sx={{
                  pl: 2,
                  position: "relative",
                  color: "text.primary",
                  "&:before": {
                    content: '"•"',
                    position: "absolute",
                    left: 0,
                    fontWeight: "bold",
                    color: "info.dark",
                  },
                }}
              >
                {insight}
              </Typography>
            ))}
          </Box>
        </Paper>
      )}

      {/* Charts Section */}
      {charts && charts.length > 0 && !isUser && (
        <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
          {charts.map((chart, index) => (
            <ChartComponent key={index} data={chart} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default MessageComponent;
