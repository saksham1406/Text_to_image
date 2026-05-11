# AI Image Generator

A beautiful text-to-image AI application powered by OpenAI's DALL-E 3 API. Transform your ideas into stunning visuals with simple text prompts.

## Features

- Generate high-quality 1024x1024 images using DALL-E 3
- Beautiful, modern UI with gradient backgrounds
- Real-time loading states and error handling
- Download generated images
- Copy and reuse prompts
- Helpful tips for better results
- Fully responsive design

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Create a new API key
4. Copy the key

### 3. Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Open `.env.local` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a detailed description of the image you want to generate
2. Click "Generate Image"
3. Wait for the AI to create your image (typically 10-30 seconds)
4. Download or save your generated image

## Tips for Better Results

- Be specific about style, colors, and mood
- Include details about lighting and composition
- Mention art styles or reference artists
- Use descriptive adjectives

## Technology Stack

- **Framework**: Next.js 13+ with App Router
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **AI Service**: OpenAI DALL-E 3
- **Icons**: Lucide React

## API Usage

The application uses the OpenAI DALL-E 3 API with the following configuration:
- Model: `dall-e-3`
- Size: `1024x1024`
- Quality: `standard`
- Images per request: `1`

## Notes

- Each image generation consumes OpenAI API credits
- Generated images are temporary and hosted by OpenAI
- Download images if you want to keep them permanently
