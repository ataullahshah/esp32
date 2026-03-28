"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Upload, 
  Play, 
  Square, 
  Settings, 
  Usb, 
  Terminal, 
  CheckCircle, 
  AlertCircle,
  Cpu,
  Save,
  FolderOpen,
  Trash2
} from "lucide-react";

// Default Arduino sketch
const DEFAULT_SKETCH = `void setup() {
  // Initialize serial communication at 9600 baud rate
  Serial.begin(9600);
  
  // Set LED pin 13 as output
  pinMode(LED_BUILTIN, OUTPUT);
  
  Serial.println("Arduino Uno R3 Ready!");
  Serial.println("Starting blink program...");
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);   // Turn LED on
  Serial.println("LED ON");
  delay(1000);                       // Wait for 1 second
  
  digitalWrite(LED_BUILTIN, LOW);    // Turn LED off
  Serial.println("LED OFF");
  delay(1000);                       // Wait for 1 second
}`;

export default function ArduinoIDE() {
  const [code, setCode] = useState(DEFAULT_SKETCH);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [serialOutput, setSerialOutput] = useState<string[]>([]);
  const [selectedPort, setSelectedPort] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("arduino:avr:uno");
  const [baudRate, setBaudRate] = useState("9600");
  const [isConnected, setIsConnected] = useState(false);
  const [status, setStatus] = useState<"idle" | "compiling" | "uploading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  
  const serialMonitorRef = useRef<HTMLDivElement>(null);
  const serialInputRef = useRef<HTMLInputElement>(null);

  // Available ports (simulated - in real app would detect actual ports)
  const availablePorts = [
    { value: "/dev/ttyUSB0", label: "/dev/ttyUSB0 (Arduino Uno)" },
    { value: "/dev/ttyACM0", label: "/dev/ttyACM0 (Arduino Uno)" },
    { value: "COM3", label: "COM3 (Arduino Uno)" },
    { value: "COM4", label: "COM4 (Arduino Uno)" },
  ];

  const boards = [
    { value: "arduino:avr:uno", label: "Arduino Uno" },
    { value: "arduino:avr:nano", label: "Arduino Nano" },
    { value: "arduino:avr:mega", label: "Arduino Mega" },
    { value: "arduino:avr:leonardo", label: "Arduino Leonardo" },
  ];

  const baudRates = ["300", "1200", "2400", "4800", "9600", "14400", "19200", "28800", "38400", "57600", "115200"];

  // Auto-scroll serial monitor
  useEffect(() => {
    if (serialMonitorRef.current) {
      serialMonitorRef.current.scrollTop = serialMonitorRef.current.scrollHeight;
    }
  }, [serialOutput]);

  // Simulate compilation
  const compileCode = async () => {
    setIsCompiling(true);
    setStatus("compiling");
    setErrorMessage("");
    
    // Simulate compilation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Basic syntax validation
    if (!code.includes("void setup()") || !code.includes("void loop()")) {
      setErrorMessage("Error: Missing setup() or loop() function");
      setStatus("error");
      setIsCompiling(false);
      return false;
    }
    
    setIsCompiling(false);
    setStatus("idle");
    return true;
  };

  // Simulate upload to Arduino
  const uploadCode = async () => {
    if (!selectedPort) {
      setErrorMessage("Error: Please select a serial port");
      setStatus("error");
      return;
    }

    const compiled = await compileCode();
    if (!compiled) return;

    setIsUploading(true);
    setStatus("uploading");
    
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsUploading(false);
    setStatus("success");
    addSerialMessage(`✓ Code uploaded successfully to ${selectedPort}`);
    
    // Reset status after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  // Connect to serial port
  const connectSerial = () => {
    if (!selectedPort) {
      setErrorMessage("Error: Please select a port first");
      return;
    }
    
    setIsConnected(true);
    addSerialMessage(`Connected to ${selectedPort} at ${baudRate} baud`);
    addSerialMessage("--- Serial Monitor Started ---");
  };

  // Disconnect from serial port
  const disconnectSerial = () => {
    setIsConnected(false);
    addSerialMessage("--- Serial Monitor Stopped ---");
  };

  // Add message to serial output
  const addSerialMessage = (message: string) => {
    setSerialOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  // Send data via serial
  const sendSerialData = () => {
    if (serialInputRef.current && serialInputRef.current.value && isConnected) {
      addSerialMessage(`TX: ${serialInputRef.current.value}`);
      // Simulate response
      setTimeout(() => {
        addSerialMessage(`RX: Received: ${serialInputRef.current.value}`);
      }, 100);
      serialInputRef.current.value = "";
    }
  };

  // Clear serial monitor
  const clearSerial = () => {
    setSerialOutput([]);
  };

  // Simulate incoming serial data (for demo purposes)
  useEffect(() => {
    if (!isConnected) return;
    
    const interval = setInterval(() => {
      const messages = [
        "LED ON",
        "LED OFF",
        "Arduino Uno R3 Ready!",
        "Starting blink program...",
        "System running normally",
        `Millis: ${Date.now()}`,
      ];
      
      if (Math.random() > 0.7) {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        addSerialMessage(randomMessage);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const getStatusColor = () => {
    switch (status) {
      case "compiling":
      case "uploading":
        return "bg-yellow-500";
      case "success":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "compiling":
        return "Compiling...";
      case "uploading":
        return "Uploading...";
      case "success":
        return "Success!";
      case "error":
        return "Error";
      default:
        return "Ready";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Cpu className="w-10 h-10 text-blue-400" />
            <div>
              <h1 className="text-3xl font-bold text-white">Arduino IDE Web</h1>
              <p className="text-blue-300">Arduino Uno R3 Code Editor & Serial Monitor</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={isConnected ? "default" : "secondary"} className={isConnected ? "bg-green-600" : ""}>
              <Usb className="w-3 h-3 mr-1" />
              {isConnected ? "Connected" : "Disconnected"}
            </Badge>
            <Badge className={getStatusColor()}>
              {getStatusText()}
            </Badge>
          </div>
        </div>

        {/* Toolbar */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                onClick={uploadCode}
                disabled={isCompiling || isUploading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
              
              <Button
                onClick={compileCode}
                disabled={isCompiling || isUploading}
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify
              </Button>

              <div className="h-8 w-px bg-slate-700 mx-2" />

              <Select value={selectedBoard} onValueChange={setSelectedBoard}>
                <SelectTrigger className="w-[200px] bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select Board" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {boards.map((board) => (
                    <SelectItem key={board.value} value={board.value} className="text-white">
                      {board.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedPort} onValueChange={setSelectedPort}>
                <SelectTrigger className="w-[250px] bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select Port" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {availablePorts.map((port) => (
                    <SelectItem key={port.value} value={port.value} className="text-white">
                      {port.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={baudRate} onValueChange={setBaudRate}>
                <SelectTrigger className="w-[120px] bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Baud Rate" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {baudRates.map((rate) => (
                    <SelectItem key={rate} value={rate} className="text-white">
                      {rate}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex-1" />

              {!isConnected ? (
                <Button onClick={connectSerial} variant="outline" className="border-green-600 text-green-400 hover:bg-green-900/30">
                  <Play className="w-4 h-4 mr-2" />
                  Open Serial Monitor
                </Button>
              ) : (
                <Button onClick={disconnectSerial} variant="outline" className="border-red-600 text-red-400 hover:bg-red-900/30">
                  <Square className="w-4 h-4 mr-2" />
                  Close Serial
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Error Message */}
        {errorMessage && (
          <Card className="bg-red-900/30 border-red-700">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 text-red-400">
                <AlertCircle className="w-5 h-5" />
                <span>{errorMessage}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setErrorMessage("")}
                  className="ml-auto text-red-400 hover:text-red-300"
                >
                  Dismiss
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Code Editor */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center">
                <Save className="w-5 h-5 mr-2 text-blue-400" />
                Code Editor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-[500px] font-mono text-sm bg-slate-900 text-green-400 p-4 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500 resize-none"
                spellCheck={false}
              />
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>{code.split("\n").length} lines</span>
                <span>{code.length} characters</span>
              </div>
            </CardContent>
          </Card>

          {/* Serial Monitor */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center justify-between">
                <div className="flex items-center">
                  <Terminal className="w-5 h-5 mr-2 text-green-400" />
                  Serial Monitor
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSerial}
                  className="text-slate-400 hover:text-white"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ScrollArea className="h-[400px] bg-slate-900 rounded-lg border border-slate-700 p-4" ref={serialMonitorRef}>
                <div className="font-mono text-sm space-y-1">
                  {serialOutput.length === 0 ? (
                    <div className="text-slate-500 italic">
                      No serial data yet. Connect to start monitoring...
                    </div>
                  ) : (
                    serialOutput.map((line, index) => (
                      <div
                        key={index}
                        className={`${
                          line.includes("TX:")
                            ? "text-blue-400"
                            : line.includes("RX:")
                            ? "text-purple-400"
                            : line.includes("Error")
                            ? "text-red-400"
                            : "text-green-400"
                        }`}
                      >
                        {line}
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>

              {/* Serial Input */}
              <div className="flex space-x-2">
                <input
                  ref={serialInputRef}
                  type="text"
                  placeholder="Enter data to send..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white font-mono text-sm focus:outline-none focus:border-blue-500"
                  disabled={!isConnected}
                  onKeyDown={(e) => e.key === "Enter" && sendSerialData()}
                />
                <Button
                  onClick={sendSerialData}
                  disabled={!isConnected}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Send
                </Button>
              </div>

              <div className="text-xs text-slate-400">
                <p>Port: {selectedPort || "Not selected"}</p>
                <p>Baud Rate: {baudRate}</p>
                <p>Board: {boards.find(b => b.value === selectedBoard)?.label}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">How to Use</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-300">
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">1. Write Code</h4>
                <p>Edit your Arduino sketch in the code editor. The default example blinks the built-in LED.</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">2. Select Board & Port</h4>
                <p>Choose your Arduino board (Uno R3) and the correct serial port from the dropdowns.</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">3. Upload & Monitor</h4>
                <p>Click Upload to compile and upload your code. Open Serial Monitor to see output data.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
