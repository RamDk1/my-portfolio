export const featuredProjects = [
  {
    title: "Mars Terrain Classifier",
    description:
      "A deep learning model that classifies 8 types of Martian terrain (craters, dunes, slope streaks, and more) from NASA HiRISE orbital images. Fine-tuned an ImageNet-pretrained ResNet18 on ~65k images, using weighted cross-entropy to handle a heavily imbalanced dataset. Reached 86.3% accuracy and 78.4% balanced accuracy on the test set.",
    tech: ["Python", "PyTorch", "torchvision", "scikit-learn", "Kaggle"],
    github: "https://github.com/RamDk1/mars_terrain_classifier",
    demo: "",
    images: [
      { src: "/projects/mars_classes.png", label: "Terrain classes" },
      { src: "/projects/confusion_matrix.png", label: "Confusion matrix" },
    ],
  },
];

export const otherProjects = [];