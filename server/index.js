const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001; // Порт сервера

app.use(cors());
app.use(express.json());

// Оновлена база даних з гарними картинками
const animals = [
  { 
    id: 1, 
    title: "Амурський Тигр", 
    category: "predator", 
    price: 2400, 
    // Фото тигра
    img: "https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Амурський тигр — один із найбільших і найрідкісніших підвидів тигра. Володар тайги."
  },
  { 
    id: 2, 
    title: "Африканський Слон", 
    category: "herbivore", 
    price: 3500, 
    // Фото слона
    img: "https://images.pexels.com/photos/1054655/pexels-photo-1054655.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Найбільший наземний ссавець. Славиться своїми великими вухами та бивнями."
  },
  { 
    id: 3, 
    title: "Гірська Горила", 
    category: "herbivore", 
    price: 2100, 
    // Фото горили
    img: "https://images.pexels.com/photos/2657973/pexels-photo-2657973.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Горили — наші найближчі родичі. Дуже розумні та сильні тварини."
  },
  { 
    id: 4, 
    title: "Велика Панда", 
    category: "herbivore", 
    price: 4000, 
    // Фото панди
    img: "https://images.pexels.com/photos/3608263/pexels-photo-3608263.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Символ збереження природи. Харчується майже виключно бамбуком."
  },
  {
    id: 5,
    title: "Лев",
    category: "predator",
    price: 2800,
    // Фото лева
    img: "https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Цар звірів. Живе у прайдах і полює в африканських саванах."
  },
  {
    id: 6,
    title: "Зебра",
    category: "herbivore",
    price: 1500,
    // Фото зебри
    img: "https://images.pexels.com/photos/750539/pexels-photo-750539.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Відома своїми чорно-білими смужками, які унікальні для кожної особини."
  }
];

// --- МАРШРУТИ ---

// Отримати всіх (або фільтрувати ?category=predator)
app.get('/animals', (req, res) => {
  const category = req.query.category;
  
  if (category && category !== 'all') {
    const filtered = animals.filter(a => a.category === category);
    res.json(filtered);
  } else {
    res.json(animals);
  }
});

// Отримати одного по ID
app.get('/animals/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const animal = animals.find(a => a.id === id);
  
  if (animal) {
    res.json(animal);
  } else {
    res.status(404).json({ message: "Not found" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});