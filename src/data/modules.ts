
/**
 * Module and Quiz Data Definitions for the App
 * 
 * This file defines the data structures and default data for the educational modules, topics, and quizzes.
 * 
 * Types:
 * 
 * - Quiz: Represents a single multiple-choice question, its options, and the correct answer index.
 * 
 * - Topic: Represents a learning topic inside a module, containing:
 *     - A unique identifier
 *     - Title and content description
 *     - A relevant code example as a string
 *     - An associated Quiz object for knowledge testing
 * 
 * - Module: Represents a complete learning module with multiple topics, including:
 *     - A unique identifier
 *     - Title and description of the module
 *     - Progress indicator (0 to 100) representing user completion status
 *     - An array of Topic objects
 * 
 * Default Data:
 * 
 * The `defaultModules` array provides example modules with detailed topics and quizzes covering web development fundamentals such as:
 * - HTML basics and structure
 * - CSS styling and layout concepts including Flexbox and responsive design
 * - JavaScript fundamentals like variables, functions, and DOM manipulation
 * 
 * Usage Notes:
 * 
 * - This data is used as the initial state in the learning application.
 * - No backend integration; data is static and meant for the interview project given to me
 * - Progress tracking to track the user progress.
 * - Quiz answers are zero-based indices referring to the options array.
 * 
 * Example Structure:
 * 
 * Module {
 *   id: string,
 *   title: string,
 *   description: string,
 *   progress: number,
 *   topics: Topic[]
 * }
 * 
 * Topic {
 *   id: string,
 *   title: string,
 *   content: string,
 *   example: string,
 *   quiz: Quiz
 * }
 * 
 * Quiz {
 *   question: string,
 *   options: string[],
 *   correctAnswer: number
 * }
 * 
 */


export type Quiz = {
  question: string;
  options: string[];
  correctAnswer: number;
};

export type Topic = {
  id: string;
  title: string;
  content: string;
  example: string;
  quiz: Quiz;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  progress: number; // 0 - 100
  topics: Topic[];
};

export const defaultModules: Module[] = [
  {
    id: "1",
    title: "Web Development Fundamentals",
    description: "Master HTML, CSS, and JavaScript basics for building modern websites.",
    progress: 0,
    topics: [
      {
        id: "1-1",
        title: "Introduction to HTML",
        content: "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It structures content using elements represented by tags.",
        example: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Welcome to HTML</h1>\n    <p>This is a paragraph.</p>\n  </body>\n</html>',
        quiz: {
          question: "What does HTML stand for?",
          options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
          ],
          correctAnswer: 0
        }
      },
      {
        id: "1-2",
        title: "CSS Styling Basics",
        content: "CSS (Cascading Style Sheets) controls the visual presentation of HTML elements. It allows you to apply colors, layouts, fonts, and responsive designs.",
        example: 'h1 {\n  color: #3498db;\n  font-size: 32px;\n  text-align: center;\n}\n\np {\n  color: #555;\n  line-height: 1.6;\n}',
        quiz: {
          question: "Which CSS property is used to change the text color?",
          options: ["font-color", "text-color", "color", "fg-color"],
          correctAnswer: 2
        }
      },
      {
        id: "1-3",
        title: "JavaScript Variables",
        content: "Variables store data values in JavaScript. Use let for variables that can change, const for constants, and avoid var in modern code.",
        example: 'let userName = "Alice";\nconst PI = 3.14159;\nlet age = 25;\n\nage = 26; // This works\n// PI = 3.14; // This would cause an error',
        quiz: {
          question: "Which keyword should you use to declare a constant in JavaScript?",
          options: ["var", "let", "const", "constant"],
          correctAnswer: 2
        }
      },
      {
        id: "1-4",
        title: "DOM Manipulation",
        content: "The Document Object Model (DOM) represents the structure of a web page. JavaScript can manipulate the DOM to dynamically change content, styles, and structure.",
        example: 'const button = document.getElementById("myBtn");\nbutton.addEventListener("click", function() {\n  document.querySelector("h1").textContent = "Clicked!";\n  document.body.style.backgroundColor = "#f0f0f0";\n});',
        quiz: {
          question: "What method is used to select an element by its ID?",
          options: ["getElement()", "getElementById()", "querySelector()", "selectById()"],
          correctAnswer: 1
        }
      },
      {
        id: "1-5",
        title: "Responsive Design",
        content: "Responsive design ensures websites work well on all devices. Use CSS media queries, flexible layouts, and relative units to create adaptive designs.",
        example: '@media (max-width: 768px) {\n  .container {\n    flex-direction: column;\n    padding: 10px;\n  }\n  \n  h1 {\n    font-size: 24px;\n  }\n}',
        quiz: {
          question: "What CSS feature allows you to apply different styles based on screen size?",
          options: ["Flexbox", "Media Queries", "Grid Layout", "Breakpoints"],
          correctAnswer: 1
        }
      },
      {
        id: "1-6",
        title: "Functions in JavaScript",
        content: "Functions are reusable blocks of code that perform specific tasks. They can accept parameters and return values, making code more organized and maintainable.",
        example: 'function calculateArea(width, height) {\n  return width * height;\n}\n\nconst area = calculateArea(5, 10);\nconsole.log(area); // Output: 50',
        quiz: {
          question: "What keyword is used to return a value from a function?",
          options: ["return", "output", "result", "send"],
          correctAnswer: 0
        }
      },
      {
        id: "1-7",
        title: "CSS Flexbox",
        content: "Flexbox is a CSS layout model that makes it easy to design flexible and responsive layouts. It distributes space and aligns items within a container.",
        example: '.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n}\n\n.item {\n  flex: 1;\n}',
        quiz: {
          question: "Which property activates flexbox on a container?",
          options: ["display: flexbox;", "layout: flex;", "display: flex;", "flex: true;"],
          correctAnswer: 2
        }
      },
      {
        id: "1-8",
        title: "Arrays and Loops",
        content: "Arrays store multiple values in a single variable. Loops allow you to iterate through arrays and perform operations on each element efficiently.",
        example: 'const fruits = ["apple", "banana", "orange"];\n\nfor (let i = 0; i < fruits.length; i++) {\n  console.log(fruits[i]);\n}\n\n// Modern approach\nfruits.forEach(fruit => console.log(fruit));',
        quiz: {
          question: "What method adds an element to the end of an array?",
          options: ["add()", "push()", "append()", "insert()"],
          correctAnswer: 1
        }
      },
      {
        id: "1-9",
        title: "Event Handling",
        content: "Events are actions that occur in the browser, such as clicks, key presses, or form submissions. JavaScript can listen for and respond to these events.",
        example: 'const form = document.querySelector("form");\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const input = document.querySelector("input").value;\n  console.log("Form submitted with:", input);\n});',
        quiz: {
          question: "Which method is used to attach an event listener to an element?",
          options: ["attachEvent()", "addEventListener()", "on()", "bindEvent()"],
          correctAnswer: 1
        }
      },
      {
        id: "1-10",
        title: "Local Storage",
        content: "Local Storage allows you to store data in the browser that persists even after the page is closed. It's useful for saving user preferences and application state.",
        example: '// Save data\nlocalStorage.setItem("username", "Alice");\nlocalStorage.setItem("theme", "dark");\n\n// Retrieve data\nconst user = localStorage.getItem("username");\n\n// Remove data\nlocalStorage.removeItem("theme");',
        quiz: {
          question: "Which method retrieves data from Local Storage?",
          options: ["getData()", "getItem()", "retrieve()", "fetch()"],
          correctAnswer: 1
        }
      }
    ]
  },
  {
    id: "2",
    title: "React Native Development",
    description: "Build cross-platform mobile applications using React Native and JavaScript.",
    progress: 0,
    topics: [
      {
        id: "2-1",
        title: "React Native Basics",
        content: "React Native allows you to build native mobile apps using React. Components render to native UI elements, providing true native performance and feel.",
        example: 'import React from "react";\nimport { View, Text, StyleSheet } from "react-native";\n\nexport default function App() {\n  return (\n    <View style={styles.container}>\n      <Text>Hello React Native!</Text>\n    </View>\n  );\n}',
        quiz: {
          question: "Which company created React Native?",
          options: ["Google", "Facebook", "Apple", "Microsoft"],
          correctAnswer: 1
        }
      },
      {
        id: "2-2",
        title: "Components and Props",
        content: "Components are the building blocks of React Native apps. Props (properties) allow you to pass data from parent to child components, making them reusable.",
        example: 'function UserCard({ name, age }) {\n  return (\n    <View style={styles.card}>\n      <Text>{name}</Text>\n      <Text>Age: {age}</Text>\n    </View>\n  );\n}\n\n<UserCard name="Alice" age={25} />',
        quiz: {
          question: "What are props in React Native?",
          options: [
            "Style properties",
            "Data passed to components",
            "Component methods",
            "State variables"
          ],
          correctAnswer: 1
        }
      },
      {
        id: "2-3",
        title: "State Management with useState",
        content: "State allows components to store and manage dynamic data. The useState hook lets you add state to functional components and trigger re-renders when state changes.",
        example: 'import { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  \n  return (\n    <View>\n      <Text>Count: {count}</Text>\n      <Button title="+" onPress={() => setCount(count + 1)} />\n    </View>\n  );\n}',
        quiz: {
          question: "Which hook is used to add state to a functional component?",
          options: ["useEffect", "useState", "useContext", "useReducer"],
          correctAnswer: 1
        }
      },
      {
        id: "2-4",
        title: "Styling in React Native",
        content: "React Native uses JavaScript objects for styling, similar to CSS but with camelCase properties. StyleSheet.create optimizes style definitions for better performance.",
        example: 'const styles = StyleSheet.create({\n  container: {\n    flex: 1,\n    backgroundColor: "#fff",\n    alignItems: "center",\n    justifyContent: "center"\n  },\n  text: {\n    fontSize: 18,\n    color: "#333"\n  }\n});',
        quiz: {
          question: "Which property is used to center items horizontally in a flex container?",
          options: ["alignItems", "justifyContent", "textAlign", "flexAlign"],
          correctAnswer: 1
        }
      },
      {
        id: "2-5",
        title: "Navigation with React Navigation",
        content: "React Navigation is the standard library for routing and navigation in React Native. It supports stack, tab, and drawer navigation patterns.",
        example: 'import { NavigationContainer } from "@react-navigation/native";\nimport { createStackNavigator } from "@react-navigation/stack";\n\nconst Stack = createStackNavigator();\n\nfunction App() {\n  return (\n    <NavigationContainer>\n      <Stack.Navigator>\n        <Stack.Screen name="Home" component={HomeScreen} />\n      </Stack.Navigator>\n    </NavigationContainer>\n  );\n}',
        quiz: {
          question: "What is the most popular navigation library for React Native?",
          options: ["React Router", "React Navigation", "Native Navigation", "Expo Router"],
          correctAnswer: 1
        }
      },
      {
        id: "2-6",
        title: "FlatList for Performance",
        content: "FlatList is an optimized component for rendering large lists. It only renders items visible on screen, providing smooth scrolling even with thousands of items.",
        example: '<FlatList\n  data={items}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => (\n    <View>\n      <Text>{item.title}</Text>\n    </View>\n  )}\n/>',
        quiz: {
          question: "Why should you use FlatList instead of ScrollView for large lists?",
          options: [
            "Better styling options",
            "Performance optimization",
            "Easier to use",
            "Better animations"
          ],
          correctAnswer: 1
        }
      },
      {
        id: "2-7",
        title: "useEffect Hook",
        content: "useEffect lets you perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after render.",
        example: 'import { useEffect, useState } from "react";\n\nfunction DataFetcher() {\n  const [data, setData] = useState(null);\n  \n  useEffect(() => {\n    fetchData().then(result => setData(result));\n  }, []); // Empty array means run once\n  \n  return <Text>{data}</Text>;\n}',
        quiz: {
          question: "When does useEffect run if given an empty dependency array []?",
          options: [
            "On every render",
            "Only once after initial render",
            "Never",
            "Only when state changes"
          ],
          correctAnswer: 1
        }
      },
      {
        id: "2-8",
        title: "Handling User Input",
        content: "TextInput is the core component for text input in React Native. You can control its value with state and respond to changes with callback functions.",
        example: 'function LoginForm() {\n  const [email, setEmail] = useState("");\n  const [password, setPassword] = useState("");\n  \n  return (\n    <View>\n      <TextInput\n        placeholder="Email"\n        value={email}\n        onChangeText={setEmail}\n      />\n      <TextInput\n        placeholder="Password"\n        secureTextEntry\n        value={password}\n        onChangeText={setPassword}\n      />\n    </View>\n  );\n}',
        quiz: {
          question: "Which prop makes a TextInput hide password characters?",
          options: ["password", "secure", "secureTextEntry", "hideText"],
          correctAnswer: 2
        }
      },
      {
        id: "2-9",
        title: "AsyncStorage",
        content: "AsyncStorage is a simple, asynchronous, persistent key-value storage system for React Native. It's ideal for storing user preferences and application state.",
        example: 'import AsyncStorage from "@react-native-async-storage/async-storage";\n\n// Save data\nawait AsyncStorage.setItem("@token", userToken);\n\n// Retrieve data\nconst token = await AsyncStorage.getItem("@token");\n\n// Remove data\nawait AsyncStorage.removeItem("@token");',
        quiz: {
          question: "Is AsyncStorage synchronous or asynchronous?",
          options: ["Synchronous", "Asynchronous", "Both", "Neither"],
          correctAnswer: 1
        }
      },
      {
        id: "2-10",
        title: "Animations with Animated API",
        content: "The Animated API provides powerful animation capabilities in React Native. It creates smooth, performant animations that run on the native thread.",
        example: 'import { Animated } from "react-native";\n\nfunction FadeInView({ children }) {\n  const fadeAnim = useRef(new Animated.Value(0)).current;\n  \n  useEffect(() => {\n    Animated.timing(fadeAnim, {\n      toValue: 1,\n      duration: 1000,\n      useNativeDriver: true\n    }).start();\n  }, []);\n  \n  return (\n    <Animated.View style={{ opacity: fadeAnim }}>\n      {children}\n    </Animated.View>\n  );\n}',
        quiz: {
          question: "What does useNativeDriver: true do in animations?",
          options: [
            "Disables animations",
            "Runs animations on native thread for better performance",
            "Makes animations slower",
            "Adds native UI elements"
          ],
          correctAnswer: 1
        }
      }
    ]
  },
  {
    id: "3",
    title: "Python Programming",
    description: "Learn Python fundamentals, data structures, and real-world applications.",
    progress: 0,
    topics: [
      {
        id: "3-1",
        title: "Python Basics",
        content: "Python is a versatile, beginner-friendly programming language. It uses indentation for code blocks and has a simple, readable syntax that emphasizes code clarity.",
        example: '# Variables and basic operations\nname = "Alice"\nage = 25\nheight = 5.6\n\nprint(f"Hello, {name}!")\nprint(f"You are {age} years old")\n\n# Simple calculation\ntotal = age * 2\nprint(total)',
        quiz: {
          question: "What is used to define code blocks in Python?",
          options: ["Curly braces {}", "Indentation", "Parentheses ()", "Semicolons ;"],
          correctAnswer: 1
        }
      },
      {
        id: "3-2",
        title: "Lists and Tuples",
        content: "Lists are mutable ordered collections that can store multiple items. Tuples are similar but immutable. Both are fundamental data structures in Python.",
        example: '# Lists (mutable)\nfruits = ["apple", "banana", "orange"]\nfruits.append("grape")\nfruits[0] = "mango"\n\n# Tuples (immutable)\ncoordinates = (10, 20)\n# coordinates[0] = 15  # This would cause an error',
        quiz: {
          question: "What is the main difference between lists and tuples?",
          options: [
            "Lists are faster",
            "Lists are mutable, tuples are immutable",
            "Tuples can only store numbers",
            "Lists use () and tuples use []"
          ],
          correctAnswer: 1
        }
      },
      {
        id: "3-3",
        title: "Dictionaries",
        content: "Dictionaries store key-value pairs, allowing fast lookups by key. They're ideal for storing structured data like user information or configuration settings.",
        example: 'user = {\n    "name": "Alice",\n    "age": 25,\n    "email": "alice@example.com"\n}\n\nprint(user["name"])  # Access value\nuser["age"] = 26     # Update value\nuser["city"] = "NYC" # Add new key-value',
        quiz: {
          question: "How do you access a value in a dictionary?",
          options: [
            "dict.value",
            "dict(key)",
            "dict[key]",
            "dict->key"
          ],
          correctAnswer: 2
        }
      },
      {
        id: "3-4",
        title: "Functions and Parameters",
        content: "Functions are reusable blocks of code that perform specific tasks. They can accept parameters and return values, making code more modular and maintainable.",
        example: 'def calculate_area(length, width):\n    """Calculate rectangle area"""\n    area = length * width\n    return area\n\n# Call function\nresult = calculate_area(5, 10)\nprint(f"Area: {result}")  # Output: Area: 50',
        quiz: {
          question: "What keyword is used to define a function in Python?",
          options: ["function", "def", "func", "define"],
          correctAnswer: 1
        }
      },
      {
        id: "3-5",
        title: "Control Flow",
        content: "Control flow statements like if, elif, and else allow your program to make decisions. They execute different code blocks based on conditions.",
        example: 'age = 18\n\nif age < 13:\n    print("Child")\nelif age < 20:\n    print("Teenager")\nelse:\n    print("Adult")\n\n# Ternary operator\nstatus = "Adult" if age >= 18 else "Minor"',
        quiz: {
          question: "Which keyword is used for alternative conditions in Python?",
          options: ["else if", "elsif", "elif", "elseif"],
          correctAnswer: 2
        }
      },
      {
        id: "3-6",
        title: "Loops: For and While",
        content: "Loops allow you to repeat code. For loops iterate over sequences, while while loops continue until a condition becomes false.",
        example: '# For loop\nfor i in range(5):\n    print(i)  # Prints 0, 1, 2, 3, 4\n\n# While loop\ncount = 0\nwhile count < 3:\n    print(count)\n    count += 1\n\n# Loop through list\nfor fruit in ["apple", "banana"]:\n    print(fruit)',
        quiz: {
          question: "What does range(5) produce?",
          options: [
            "Numbers 1 to 5",
            "Numbers 0 to 5",
            "Numbers 0 to 4",
            "Numbers 1 to 4"
          ],
          correctAnswer: 2
        }
      },
      {
        id: "3-7",
        title: "List Comprehensions",
        content: "List comprehensions provide a concise way to create lists. They're more readable and often faster than traditional loops for simple list operations.",
        example: '# Traditional approach\nsquares = []\nfor i in range(10):\n    squares.append(i ** 2)\n\n# List comprehension\nsquares = [i ** 2 for i in range(10)]\n\n# With condition\neven_squares = [i ** 2 for i in range(10) if i % 2 == 0]',
        quiz: {
          question: "What is the advantage of list comprehensions?",
          options: [
            "They run faster and are more concise",
            "They use less memory",
            "They can only create number lists",
            "They are easier to debug"
          ],
          correctAnswer: 0
        }
      },
      {
        id: "3-8",
        title: "File Handling",
        content: "Python makes it easy to read from and write to files. Use the with statement to ensure files are properly closed after operations.",
        example: '# Writing to a file\nwith open("data.txt", "w") as file:\n    file.write("Hello, World!\\n")\n    file.write("Python is awesome!")\n\n# Reading from a file\nwith open("data.txt", "r") as file:\n    content = file.read()\n    print(content)',
        quiz: {
          question: "What mode is used to write to a file in Python?",
          options: ["'r'", "'w'", "'a'", "'x'"],
          correctAnswer: 1
        }
      },
      {
        id: "3-9",
        title: "Exception Handling",
        content: "Exception handling allows your program to gracefully handle errors instead of crashing. Use try-except blocks to catch and handle exceptions.",
        example: 'try:\n    number = int(input("Enter a number: "))\n    result = 100 / number\n    print(f"Result: {result}")\nexcept ValueError:\n    print("Invalid input! Please enter a number.")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\nfinally:\n    print("Operation completed.")',
        quiz: {
          question: "Which block always executes regardless of whether an exception occurred?",
          options: ["try", "except", "finally", "else"],
          correctAnswer: 2
        }
      },
      {
        id: "3-10",
        title: "Object-Oriented Programming",
        content: "OOP in Python allows you to create classes and objects. Classes define blueprints for objects, encapsulating data and behavior together.",
        example: 'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def greet(self):\n        return f"Hi, I\'m {self.name}!"\n\n# Create object\nperson = Person("Alice", 25)\nprint(person.greet())  # Output: Hi, I\'m Alice!',
        quiz: {
          question: "What method is automatically called when creating a new object?",
          options: ["__new__()", "__init__()", "__create__()", "__start__()"],
          correctAnswer: 1
        }
      }
    ]
  }
];