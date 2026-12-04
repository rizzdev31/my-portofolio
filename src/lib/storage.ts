import fs from "fs";
import path from "path";
import { PortfolioData, ContactMessage } from "../types/portfolio";
import { initialPortfolioData } from "../data/initialData";

const dataDir = path.join(process.cwd(), "data");
const portfolioFilePath = path.join(dataDir, "portfolio.json");
const messagesFilePath = path.join(dataDir, "messages.json");

function ensureDirectory() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

export function getPortfolioData(): PortfolioData {
  ensureDirectory();
  try {
    if (fs.existsSync(portfolioFilePath)) {
      const content = fs.readFileSync(portfolioFilePath, "utf-8");
      return JSON.parse(content) as PortfolioData;
    }
  } catch (error) {
    console.error("Error reading portfolio data, falling back to default:", error);
  }
  // Initialize file with default data
  savePortfolioData(initialPortfolioData);
  return initialPortfolioData;
}

export function savePortfolioData(data: PortfolioData): boolean {
  ensureDirectory();
  try {
    fs.writeFileSync(portfolioFilePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    return false;
  }
}

export function getContactMessages(): ContactMessage[] {
  ensureDirectory();
  try {
    if (fs.existsSync(messagesFilePath)) {
      const content = fs.readFileSync(messagesFilePath, "utf-8");
      return JSON.parse(content) as ContactMessage[];
    }
  } catch (error) {
    console.error("Error reading messages:", error);
  }
  return [];
}

export function saveContactMessage(msg: Omit<ContactMessage, "id" | "createdAt" | "read">): ContactMessage {
  ensureDirectory();
  const messages = getContactMessages();
  const newMessage: ContactMessage = {
    ...msg,
    id: "msg-" + Date.now(),
    createdAt: new Date().toISOString(),
    read: false,
  };
  messages.unshift(newMessage);
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), "utf-8");
  return newMessage;
}

export function markMessageRead(id: string): boolean {
  ensureDirectory();
  const messages = getContactMessages();
  const target = messages.find((m) => m.id === id);
  if (target) {
    target.read = true;
    fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), "utf-8");
    return true;
  }
  return false;
}
