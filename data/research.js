window.RESEARCH_DATA = [
  {
    slug: "sonar-seismic-imaging",
    title: "Acoustic & Seismic Signal Processing",
    summary: "Automated morphological processing and feature detection in sub-bottom profiler sonar images and geophysical data.",
    blocks: [
      {
        type: "text",
        content: "Extracting subtle subsurface targets from noisy sonar and seismic profiles is essential for marine geophysical exploration. My work focuses on morphological filtering and automated hyperbola-shaped signature detection algorithms that are robust against complex seafloor clutter."
      },
      {
        type: "image",
        src: "./assets/photos/Symi.jpg",
        caption: "Figure 1: Field / survey reference photo (Symi.jpg)."
      },
      {
        type: "text",
        content: "In practice, raw profiler records often suffer from seafloor multiples and varying gain. Combining multi-scale structuring elements suppresses background noise while keeping diffraction arcs intact."
      },
      {
        type: "image",
        src: "./assets/chen.jpg",
        caption: "Figure 2: Supplementary image / experimental record."
      },
      {
        type: "text",
        content: "This two-stage pipeline provides a clean prior for downstream pickers and inversion workflows."
      }
    ],
    methods: [
      "Mathematical morphological processing tailored to sub-bottom profiler (SBP) sonar profiles",
      "Automated detection and localization of hyperbola-shaped diffraction signatures",
      "Signal-to-noise enhancement for near-surface and marine acoustic imaging"
    ],
    relatedPubs: [
      "Chen, P., Lu, S., & Cai, C.* (2024). Automated Detection of Hyperbola-Shaped Signature in Subbottom Profiler Sonar Image with Morphological Processing. IEEE TGRS."
    ]
  },

  {
    slug: "gpu-cuda-hpc",
    title: "GPU & CUDA Parallel Computing",
    summary: "Accelerating geophysical attribute computation, motion estimation, and scientific computing workflows on GPUs.",
    overview: "Large-scale seismic attribute extraction and signal tracking tasks require high computational throughput. I design parallel algorithms using CUDA and GPU acceleration strategies to drastically reduce processing time while maintaining numerical accuracy.",
    methods: [
      "CUDA kernel design and memory access optimization for 3D seismic dip and azimuth estimation",
      "GPU-accelerated fast motion estimation and benchmarking across parallel architectures",
      "Teaching and curriculum development in High Performance Computing and Parallel Algorithm Programming"
    ],
    relatedPubs: [
      "Chen, P., Xiang, W., & Zhang, Q.* (2019). Seismic Dip and Azimuth Parallel Algorithm Based on CUDA. Journal of Computer Applications.",
      "Chen, P., Peng, B.*, Zou, A., & Xu, L. (2019). Performance Comparison of GPU-accelerated Fast Motion Estimation Method. IEEE ISPA.",
      "He, T., Chen, P., Peng, B.*, & Jiang, J. (2020). Performance assessment of motion tracking methods in ultrasound-based shear wave elastography. IEEE SMC."
    ]
  },
  {
    slug: "deep-learning-seismic",
    title: "Deep Learning for Seismic Data Processing",
    summary: "Applying modern vision-transformer architectures such as improved Uformer networks to seismic denoising and multiple suppression.",
    overview: "Free-surface multiples heavily contaminate marine seismic records and degrade downstream imaging. By integrating improved Uformer network architectures with geophysical domain priors, we can effectively suppress multiples while preserving primary reflections.",
    methods: [
      "Transformer-based encoder-decoder architectures (improved Uformer) for seismic wavefield separation",
      "End-to-end free-surface multiple suppression with preserved primary amplitude fidelity",
      "Hybrid data-driven and physics-informed seismic processing workflows"
    ],
    relatedPubs: [
      "Zhang, Q., Liu, Y., Li, Y.*, Tang, S., Chen, P., & Zhang, Y. (2026). Free surface multiple suppression based on improved Uformer network. Journal of Applied Geophysics."
    ]
  }
];