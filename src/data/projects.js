/**
 * projects.js
 * Central data source for all portfolio projects.
 * Add / edit projects here — the UI updates automatically.
 */

export const projects = [
  {
    id: 'video-captioning',
    title: 'Video Captioning in Nepali Language',
    year: '2024',
    excerpt:
      'End-to-end deep learning system that generates natural language descriptions for video content using encoder-decoder architecture with temporal attention.',
    thumb: {
      gradient: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
      icon: '🎬',
    },
    tags: [
      { label: 'Deep Learning', color: 'purple' },
      { label: 'NLP',           color: 'teal'   },
      { label: 'Computer Vision', color: 'pink' },
    ],
    overview:
      'An end-to-end deep learning system that automatically generates accurate natural language descriptions for video content. The model processes temporal sequences of visual frames and outputs coherent, descriptive captions using a sophisticated encoder-decoder pipeline.',
    highlights: [
      'CNN visual encoder (ResNet-152) paired with a Transformer decoder for caption generation',
      'Temporal attention mechanism to selectively focus on key video frames',
      'Trained on MSVD and MSR-VTT benchmark datasets (200k+ video-caption pairs)',
      'Achieved BLEU-4: 52.3, CIDEr: 0.89, METEOR: 0.34 on held-out test sets',
      'Supports variable-length videos up to 60 seconds with real-time inference',
      'Deployed as a REST API (Flask) with ~1.2 s average inference latency',
    ],
    technologies: [
      'Python', 'PyTorch', 'OpenCV', 'NLTK', 'ResNet-152',
      'Transformer', 'Flask', 'NumPy', 'Pandas',
    ],
    outcome:
      'The system demonstrates robust temporal understanding and produces human-quality captions. Practical applications include accessibility tools for the visually impaired, automated video indexing, and content summarisation at scale.',
    github: 'https://github.com/yourusername/video-captioning',
  },
  {
    id: 'nerf-synthesis',
    title: '3D Novel View Synthesis using NeRF',
    year: '2024',
    excerpt:
      'Neural Radiance Fields implementation to synthesize photorealistic novel views of 3D scenes from sparse 2D images, enabling immersive scene reconstruction.',
    thumb: {
      gradient: 'linear-gradient(135deg, #0f0c29 0%, #302b63 60%, #24243e 100%)',
      icon: '🌐',
    },
    tags: [
      { label: 'NeRF',      color: 'purple' },
      { label: '3D Vision', color: 'pink'   },
      { label: 'Research',  color: 'teal'   },
    ],
    overview:
      'Implementation of Neural Radiance Fields (NeRF) for synthesizing photorealistic novel views of 3D scenes from a sparse collection of 2D images. The model learns an implicit, continuous volumetric scene representation encoded in the weights of a fully connected MLP.',
    highlights: [
      'MLP maps 5D coordinates (x, y, z, θ, φ) to RGB colour and volume density',
      'Hierarchical volume sampling for efficient ray marching (coarse + fine networks)',
      'Fourier positional encoding to represent high-frequency scene geometry',
      'Evaluated on NeRF-Synthetic and LLFF real-world datasets',
      'PSNR: 31.2 dB, SSIM: 0.947, LPIPS: 0.041 on Lego scene',
      'Extended to Instant-NGP hash-grid encoding for ~100× faster training',
    ],
    technologies: [
      'Python', 'PyTorch', 'CUDA', 'NumPy', 'Matplotlib',
      'Open3D', 'tiny-cuda-nn', 'OpenCV',
    ],
    outcome:
      'NeRF represents a paradigm shift in 3D scene understanding — replacing explicit meshes with implicit neural representations. Applications include AR/VR content creation, digital heritage preservation, and simulation environments for robotics.',
    github: 'https://github.com/yourusername/nerf-synthesis',
  },
  {
    id: 'fraud-detection',
    title: 'Credit Card Fraudulent Detection',
    year: '2023',
    excerpt:
      'ML pipeline to detect fraudulent credit card transactions in real time using ensemble methods, achieving high precision on severely imbalanced financial datasets.',
    thumb: {
      gradient: 'linear-gradient(135deg, #1a1a2e 0%, #e94560 60%, #16213e 100%)',
      icon: '🛡️',
    },
    tags: [
      { label: 'Machine Learning', color: 'teal'   },
      { label: 'FinTech',          color: 'purple' },
      { label: 'Anomaly Detection',color: 'pink'   },
    ],
    overview:
      'A production-grade machine learning pipeline designed to detect fraudulent credit card transactions in real time. The system addresses the severe class imbalance inherent in fraud datasets (fraud rate < 0.2 %) and achieves high precision while keeping false positives to a minimum.',
    highlights: [
      'Ensemble of XGBoost, Random Forest, and LightGBM with stacking meta-learner',
      'SMOTE + Tomek Links for intelligent resampling of the minority fraud class',
      'Feature engineering: transaction velocity, merchant category risk scores, geo-distance flags',
      'ROC-AUC: 99.2 %, Precision (fraud): 94.7 %, Recall (fraud): 91.3 %',
      'Real-time scoring API (FastAPI) handling 10 000+ transactions per second',
      'SHAP explainability layer for auditable, regulation-compliant decisions',
    ],
    technologies: [
      'Python', 'Scikit-learn', 'XGBoost', 'LightGBM',
      'Pandas', 'SHAP', 'FastAPI', 'Docker', 'PostgreSQL',
    ],
    outcome:
      'The model significantly reduces financial losses by intercepting fraudulent transactions before settlement. The SHAP-based explanation layer makes it suitable for regulated financial environments where every model decision must be auditable and explainable.',
    github: 'https://github.com/yourusername/fraud-detection',
  },
]
