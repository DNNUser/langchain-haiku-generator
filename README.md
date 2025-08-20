# LangChain Haiku Generator

A simple Node.js application that uses LangChain and OpenAI's GPT model to generate creative haikus about web development.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Code Structure](#code-structure)
- [How It Works](#how-it-works)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## 🔍 Overview

This application demonstrates the integration of LangChain with OpenAI's language models to create a specialized AI assistant that generates haikus. The app uses a structured prompt template to ensure consistent output format and leverages the power of GPT models for creative text generation.

## ✨ Features

- **AI-Powered Haiku Generation**: Creates original haikus about web development
- **LangChain Integration**: Uses LangChain's prompt templates and chains for structured AI interactions
- **OpenAI GPT Integration**: Leverages OpenAI's GPT-4o-mini model for high-quality text generation
- **Environment Variable Management**: Secure API key handling using dotenv
- **ES6 Module Support**: Modern JavaScript with import/export syntax

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (version 14 or higher)
- **npm** (Node Package Manager)
- **OpenAI API Key** (from [OpenAI Platform](https://platform.openai.com/api-keys))

## 🚀 Installation

1. **Clone or download the project files**

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install:
   - `@langchain/core`: Core LangChain functionality
   - `@langchain/openai`: OpenAI integration for LangChain
   - `langchain`: Main LangChain library
   - `openai`: OpenAI API client
   - `dotenv`: Environment variable management

## ⚙️ Configuration

1. **Set up your OpenAI API Key**:
   - Create a `.env` file in the project root
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_actual_openai_api_key_here
     ```

2. **Environment File Security**:
   - Never commit your `.env` file to version control
   - Add `.env` to your `.gitignore` file
   - Keep your API key secure and private

## 🎯 Usage

Run the application:

```bash
node langchain.js
```

**Expected Output**:
```
[dotenv@17.2.1] injecting env (1) from .env
Lines of code entwined,  
Pixels dance on screens so bright,  
Web dreams come alive.
```

## 🏗️ Code Structure

### File Overview

```
├── langchain.js      # Main application file
├── package.json      # Project dependencies and configuration
├── .env             # Environment variables (API keys)
└── README.md        # This documentation file
```

### Main Components

#### 1. **Environment Setup**
```javascript
import { config } from "dotenv";
config(); // Loads environment variables from .env file
```

#### 2. **LangChain Imports**
```javascript
import { ChatOpenAI } from "@langchain/openai";           // OpenAI chat model
import { ChatPromptTemplate } from "@langchain/core/prompts"; // Prompt templating
import { LLMChain } from "langchain/chains";              // Chain orchestration
```

#### 3. **Model Initialization**
```javascript
const llm = new ChatOpenAI({
  modelName: "gpt-4o-mini",   // OpenAI model selection
  temperature: 0,             // Deterministic output (0 = no randomness)
});
```

#### 4. **Prompt Template**
```javascript
const prompt = ChatPromptTemplate.fromTemplate(
  "Write a haiku about {topic}. Follow the traditional 5-7-5 syllable pattern."
);
```

#### 5. **Chain Creation and Execution**
```javascript
const chain = new LLMChain({ llm, prompt });
const result = await chain.invoke({ topic: "web development" });
```

## 🔧 How It Works

### Step-by-Step Process

1. **Environment Loading**: The application loads the OpenAI API key from the `.env` file using dotenv

2. **Model Initialization**: Creates a ChatOpenAI instance configured with:
   - Model: `gpt-4o-mini` (efficient and cost-effective)
   - Temperature: `0` (ensures consistent, deterministic output)

3. **Prompt Template Creation**: Defines a structured prompt that:
   - Requests a haiku about a specific topic
   - Specifies the traditional 5-7-5 syllable pattern
   - Uses a template variable `{topic}` for flexibility

4. **Chain Assembly**: Combines the language model and prompt template into an LLMChain

5. **Execution**: Invokes the chain with the topic "web development" and returns the generated haiku

### LangChain Benefits

- **Modularity**: Separates concerns (model, prompt, chain logic)
- **Reusability**: Easy to modify topics or prompt templates
- **Scalability**: Can be extended with additional processing steps
- **Error Handling**: Built-in retry mechanisms and error management

## 🛠️ Troubleshooting

### Common Issues

#### Import Statement Error
```
SyntaxError: Cannot use import statement outside a module
```
**Solution**: Ensure `package.json` includes `"type": "module"`

#### Missing API Key Error
```
OpenAIError: The OPENAI_API_KEY environment variable is missing
```
**Solution**: 
1. Check that `.env` file exists
2. Verify API key is correctly set in `.env`
3. Ensure dotenv is properly configured in the code

#### Module Not Found Errors
```
Cannot find module '@langchain/openai'
```
**Solution**: Run `npm install` to install all dependencies

### Configuration Options

#### Model Selection
You can change the OpenAI model by modifying the `modelName` parameter:
```javascript
const llm = new ChatOpenAI({
  modelName: "gpt-4",        // More powerful but more expensive
  // modelName: "gpt-3.5-turbo", // Faster and cheaper alternative
  temperature: 0,
});
```

#### Temperature Settings
Adjust creativity vs consistency:
```javascript
temperature: 0,    // Deterministic, consistent output
temperature: 0.7,  // Balanced creativity and consistency
temperature: 1.0,  // Maximum creativity and randomness
```

#### Custom Topics
Modify the topic in the chain invocation:
```javascript
const result = await chain.invoke({ topic: "artificial intelligence" });
const result = await chain.invoke({ topic: "coffee brewing" });
const result = await chain.invoke({ topic: "space exploration" });
```

## 🤝 Contributing

To extend this application:

1. **Add new prompt templates** for different poetry styles
2. **Implement topic randomization** for varied outputs
3. **Add input validation** and error handling
4. **Create a web interface** using Express.js
5. **Add multiple language support** for international haikus

## 📝 License

This project is for educational and demonstration purposes. Please ensure compliance with OpenAI's usage policies when using their API.

## 🔗 Resources

- [LangChain Documentation](https://js.langchain.com/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Node.js ES Modules Guide](https://nodejs.org/api/esm.html)
- [dotenv Documentation](https://github.com/motdotla/dotenv)