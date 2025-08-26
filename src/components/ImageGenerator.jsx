import React, { useState } from 'react';
import { Image, Download, Loader } from 'lucide-react';

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateImage = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    // Simulasi generate image (replace with actual API call)
    setTimeout(() => {
      setGeneratedImage(`https://picsum.photos/512/512?random=${Date.now()}`);
      setIsGenerating(false);
    }, 3000);
  };

  const downloadImage = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'ai-generated-image.jpg';
      link.click();
    }
  };

  return (
    <div className="image-generator">
      <div className="generator-header">
        <h2>AI Image Generator</h2>
        <p>Create stunning images from your descriptions</p>
      </div>

      <form className="prompt-form" onSubmit={generateImage}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate..."
          rows={4}
          disabled={isGenerating}
        />
        <button type="submit" disabled={!prompt.trim() || isGenerating}>
          {isGenerating ? <Loader className="loading-icon" size={20} /> : <Image size={20} />}
          {isGenerating ? 'Generating...' : 'Generate Image'}
        </button>
      </form>

      {generatedImage && (
        <div className="generated-image">
          <img src={generatedImage} alt="Generated" />
          <div className="image-actions">
            <button onClick={downloadImage}>
              <Download size={16} />
              Download
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;