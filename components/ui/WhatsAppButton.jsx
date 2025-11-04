// "use client";
// import { useState, useEffect, useRef } from "react";
// import {
//   Phone,
//   X,
//   MessageCircle,
//   Send,
//   User,
//   Bot,
//   Sparkles,
//   Clock,
//   CheckCircle,
//   Code,
//   Smartphone,
//   Globe,
//   Link,
// } from "lucide-react";

// const KatchinCareChatWidget = () => {
//   const phoneNumber = "+91334490988";
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedService, setSelectedService] = useState("");
//   const [showAutoPrompt, setShowAutoPrompt] = useState(false);
//   const [chatMessages, setChatMessages] = useState([]);
//   const [userInput, setUserInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [isThinking, setIsThinking] = useState(false);
//   const [showQuickQuestions, setShowQuickQuestions] = useState(true);
//   const [userName, setUserName] = useState("");
//   const [chatStep, setChatStep] = useState("greeting");
//   const [userLocation, setUserLocation] = useState("");
//   const [conversationContext, setConversationContext] = useState({
//     discussedServices: [],
//     mentionedBudget: false,
//     askedAboutTimeline: false,
//     requestedPortfolio: false,
//   });
//   const [aiPersonality] = useState({
//     enthusiasm: 0.8,
//     formality: 0.4,
//     humor: 0.3,
//   });
//   const messagesEndRef = useRef(null);

//   const services = [
//     {
//       name: "Mobile App Development",
//       icon: "📱",
//       desc: "Native iOS & Android apps with modern UI/UX",
//       tech: "React Native, Flutter, Swift, Kotlin",
//       timeline: "8-20 weeks",
//       priceRange: "₹2-25 Lakhs",
//     },
//     {
//       name: "Web Development",
//       icon: "🌐",
//       desc: "Responsive websites & progressive web apps",
//       tech: "React, Next.js, Node.js, PHP",
//       timeline: "6-16 weeks",
//       priceRange: "₹50K-10 Lakhs",
//     },
//     {
//       name: "Blockchain Development",
//       icon: "⛓️",
//       desc: "Smart contracts, DeFi, NFT marketplaces",
//       tech: "Solidity, Web3.js, Ethereum, Polygon",
//       timeline: "12-30 weeks",
//       priceRange: "₹5-30 Lakhs",
//     },
//     {
//       name: "E-commerce Solutions",
//       icon: "🛒",
//       desc: "Custom online stores & payment gateways",
//       tech: "Shopify, WooCommerce, Magento",
//       timeline: "10-24 weeks",
//       priceRange: "₹3-15 Lakhs",
//     },
//     {
//       name: "AI/ML Integration",
//       icon: "🤖",
//       desc: "Chatbots, recommendation systems",
//       tech: "Python, TensorFlow, OpenAI API",
//       timeline: "8-20 weeks",
//       priceRange: "₹4-18 Lakhs",
//     },
//     {
//       name: "Cloud & DevOps",
//       icon: "☁️",
//       desc: "AWS, Azure deployment & CI/CD",
//       tech: "Docker, Kubernetes, Jenkins",
//       timeline: "4-12 weeks",
//       priceRange: "₹3-12 Lakhs",
//     },
//   ];

//   const quickQuestions = [
//     "How much does mobile app development cost?",
//     "What blockchain services do you provide?",
//     "Can you build a website like Amazon/Flipkart?",
//     "Do you develop crypto trading apps?",
//     "What's the timeline for a complete web app?",
//     "Can you integrate payment gateways?",
//     "Do you provide app store deployment?",
//     "What technologies do you use for mobile apps?",
//     "Can you build NFT marketplace?",
//     "Do you offer maintenance after launch?",
//   ];

//   const expertResponses = {
//     "How much does mobile app development cost?": {
//       response:
//         "Mobile app development costs typically range from ₹2-25 Lakhs, depending on complexity, features, and platform (iOS, Android, or both). For example, a simple app with basic features might cost ₹2-5 Lakhs, while a complex app with custom UI and integrations could go up to ₹20-25 Lakhs.",
//       followUp: "Would you like a detailed cost breakdown for your app idea?",
//     },
//     "What blockchain services do you provide?": {
//       response:
//         "We offer comprehensive blockchain solutions including smart contracts, DeFi platforms, NFT marketplaces, and crypto wallets. Our tech stack includes Solidity, Web3.js, Ethereum, and Polygon.",
//       followUp:
//         "Are you interested in a specific blockchain application like NFTs or DeFi?",
//     },
//     "Can you build a website like Amazon/Flipkart?": {
//       response:
//         "Yes, we can build robust e-commerce platforms similar to Amazon or Flipkart! We use technologies like Shopify, WooCommerce, or custom solutions with React/Next.js for scalable, user-friendly online stores with features like product catalogs, payment gateways, and order management.",
//       followUp:
//         "What specific features do you want in your e-commerce website?",
//     },
//     "Do you develop crypto trading apps?": {
//       response:
//         "Absolutely, we develop secure and high-performance crypto trading apps with features like real-time market data, wallet integration, and advanced trading tools, built using technologies like React Native and Web3.js.",
//       followUp:
//         "Do you have specific requirements for your crypto trading app?",
//     },
//     "What's the timeline for a complete web app?": {
//       response:
//         "A complete web app typically takes 6-16 weeks, depending on features and complexity. A simple web app might take 6-8 weeks, while a feature-rich app with custom APIs and integrations could take 12-16 weeks.",
//       followUp: "When are you planning to launch your web app?",
//     },
//     "Can you integrate payment gateways?": {
//       response:
//         "Yes, we integrate secure payment gateways like Stripe, PayPal, Razorpay, and more into apps and websites, ensuring seamless and safe transactions for your users.",
//       followUp: "Which payment gateways are you considering for your project?",
//     },
//     "Do you provide app store deployment?": {
//       response:
//         "We handle end-to-end app store deployment for both iOS (App Store) and Android (Google Play), including account setup, compliance, and optimization for discoverability.",
//       followUp: "Are you targeting both iOS and Android platforms?",
//     },
//     "What technologies do you use for mobile apps?": {
//       response:
//         "We use React Native and Flutter for cross-platform apps, and Swift (iOS) or Kotlin (Android) for native apps, ensuring high performance and modern UI/UX.",
//       followUp: "Do you prefer a native or cross-platform mobile app?",
//     },
//     "Can you build NFT marketplace?": {
//       response:
//         "Yes, we build fully functional NFT marketplaces with features like minting, bidding, and wallet integration, using Solidity, Web3.js, and Ethereum/Polygon networks.",
//       followUp: "What unique features do you want in your NFT marketplace?",
//     },
//     "Do you offer maintenance after launch?": {
//       response:
//         "We provide post-launch maintenance and support, including bug fixes, updates, and performance optimization, with flexible plans tailored to your needs.",
//       followUp: "Would you like details on our maintenance packages?",
//     },
//   };

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [chatMessages]);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowAutoPrompt(true);
//     }, 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     const greetingVariations = [
//       "Hello there! 👋 I'm Alex, your AI consultant from KatchinTech. How can I assist you today?",
//       "Hi! I'm Alex from KatchinTech. Ready to discuss your development project?",
//       "Greetings! 👋 Alex here, your KatchinTech development assistant. What brings you here today?",
//       "Welcome! I'm Alex, here to help with all your app and web development questions. How can I assist?",
//     ];

//     setChatMessages([
//       {
//         type: "bot",
//         message:
//           greetingVariations[
//             Math.floor(Math.random() * greetingVariations.length)
//           ],
//         timestamp: new Date(),
//         avatar: "🤖",
//       },
//     ]);
//   }, []);

//   const simulateTyping = (callback, message) => {
//     setIsTyping(true);
//     const baseDelay = 1000;
//     const lengthDelay = message.length * 30;
//     const complexityDelay = (message.split("\n").length - 1) * 500;
//     const randomDelay = Math.random() * 1000;
//     const totalDelay = baseDelay + lengthDelay + complexityDelay + randomDelay;

//     if (Math.random() < 0.3 && message.length > 100) {
//       setIsThinking(true);
//     }

//     setTimeout(() => {
//       setIsTyping(false);
//       setIsThinking(false);
//       callback();
//     }, Math.min(totalDelay, 6000));
//   };

//   const addBotMessage = (message, delay = 2000) => {
//     simulateTyping(() => {
//       setChatMessages((prev) => [
//         ...prev,
//         {
//           type: "bot",
//           message,
//           timestamp: new Date(),
//           avatar: "🤖",
//         },
//       ]);
//     }, message);
//   };

//   const addUserMessage = (message) => {
//     setChatMessages((prev) => [
//       ...prev,
//       {
//         type: "user",
//         message,
//         timestamp: new Date(),
//         avatar: userName ? userName.charAt(0).toUpperCase() : "👤",
//       },
//     ]);
//   };

//   const normalizeInput = (input) => {
//     const commonTypos = {
//       websit: "website",
//       apl: "app",
//       blokchain: "blockchain",
//       develpment: "development",
//       mibile: "mobile",
//       applicaton: "application",
//     };

//     let normalized = input.toLowerCase();
//     Object.entries(commonTypos).forEach(([typo, correct]) => {
//       normalized = normalized.replace(new RegExp(typo, "gi"), correct);
//     });
//     return normalized;
//   };

//   const generateFollowUp = (context) => {
//     const followUps = [];

//     if (context.mentionedBudget && !context.askedAboutTimeline) {
//       followUps.push(
//         "Would you like me to estimate a timeline for your budget range?"
//       );
//     }

//     if (context.discussedServices.length > 0 && !context.mentionedBudget) {
//       const service = services.find(
//         (s) => s.name === context.discussedServices[0]
//       );
//       followUps.push(
//         `For ${service.name}, typical budgets range from ${service.priceRange}. Would you like more specific pricing details?`
//       );
//     }

//     if (context.discussedServices.length > 0 && !context.requestedPortfolio) {
//       followUps.push(
//         `Would you like to see some examples of our ${context.discussedServices[0]} projects?`
//       );
//     }

//     return followUps.length > 0
//       ? followUps[Math.floor(Math.random() * followUps.length)]
//       : "Is there anything else I can help you with?";
//   };

//   const generateAIResponse = (message, context) => {
//     const normalizedMessage = normalizeInput(message);

//     if (/hi|hello|hey|greetings/i.test(normalizedMessage)) {
//       return `Hello${
//         userName ? ` ${userName}` : ""
//       }! 😊 How can I assist you with your development project today?`;
//     }

//     if (/thank|thanks|appreciate/i.test(normalizedMessage)) {
//       return `You're very welcome${
//         userName ? ` ${userName}` : ""
//       }! It's my pleasure to assist. Is there anything else you'd like to know about our development services?`;
//     }

//     if (/bye|goodbye|see you|later/i.test(normalizedMessage)) {
//       return `Goodbye${
//         userName ? ` ${userName}` : ""
//       }! 👋 Feel free to come back anytime if you have more questions about app development. Have a great day!`;
//     }

//     if (
//       normalizedMessage.includes("my name is") ||
//       normalizedMessage.includes("i am") ||
//       normalizedMessage.includes("i'm")
//     ) {
//       const words = message.split(" ");
//       const nameIndex =
//         words.findIndex((word) => word.toLowerCase().includes("name")) + 2;
//       if (nameIndex < words.length) {
//         const extractedName = words[nameIndex].replace(/[^a-zA-Z]/g, "");
//         if (extractedName.length > 1) {
//           setUserName(extractedName);
//           return `Nice to meet you, ${extractedName}! 😊 I'm Alex, your dedicated consultant at KatchinTech. Now I can provide more personalized recommendations for your project!`;
//         }
//       }
//     }

//     const keywordResponses = {
//       app: "When you say 'app', are you looking for iOS, Android, or cross-platform development?",
//       website:
//         "For websites, we specialize in everything from simple landing pages to complex web applications. What's your primary goal for the website?",
//       blockchain:
//         "Blockchain is one of our specialties! Are you interested in NFTs, DeFi, smart contracts, or another blockchain application?",
//       "cost|price|budget":
//         "I'd be happy to provide pricing estimates! Could you share more details about your project scope so I can give you accurate figures?",
//       "time|timeline|duration":
//         "Project timelines vary based on complexity. A simple app might take 8-12 weeks, while more complex projects could take 6+ months. What's your ideal launch date?",
//       "team|developers":
//         "Our team consists of 50+ experts across mobile, web, and blockchain development. We can assemble the perfect team for your project needs!",
//       "experience|portfolio":
//         "We've delivered 200+ successful projects across various industries. I can share specific case studies relevant to your project if you'd like!",
//     };

//     for (const [keywords, response] of Object.entries(keywordResponses)) {
//       if (new RegExp(keywords).test(normalizedMessage)) {
//         return response;
//       }
//     }

//     let response = `Interesting question! ${
//       [
//         "Based on my knowledge of similar projects,",
//         "From our experience in the industry,",
//         "Considering current technology trends,",
//         "Taking into account your requirements,",
//         "Based on our team's expertise,",
//       ][Math.floor(Math.random() * 5)]
//     } I'd recommend discussing this further with our technical team to provide the most accurate information. Would you like me to connect you with a specialist?`;

//     if (aiPersonality.enthusiasm > 0.5 && Math.random() < 0.6) {
//       const enthusiasticPhrases = [
//         "That's awesome!",
//         "Great question!",
//         "I'm excited about this!",
//         "Fantastic!",
//       ];
//       response = `${
//         enthusiasticPhrases[
//           Math.floor(Math.random() * enthusiasticPhrases.length)
//         ]
//       } ${response}`;
//     }

//     if (aiPersonality.humor > 0.5 && Math.random() < 0.2) {
//       const jokes = [
//         "\n\nFun fact: Our developers drink more coffee than code they write! ☕",
//         "\n\nDid you know? The first computer bug was an actual moth! 🦋",
//       ];
//       response += jokes[Math.floor(Math.random() * jokes.length)];
//     }

//     return response;
//   };

//   const handleQuickQuestion = (question) => {
//     try {
//       addUserMessage(question);
//       setShowQuickQuestions(false);

//       const expertAnswer = expertResponses[question];
//       if (expertAnswer) {
//         addBotMessage(expertAnswer.response, 2500);
//         setTimeout(() => {
//           addBotMessage(expertAnswer.followUp, 1500);
//         }, 4000);
//       } else {
//         addBotMessage(
//           "Hmm, I need more info to answer that. Could you clarify a bit?",
//           2000
//         );
//       }
//     } catch (error) {
//       console.error("Error handling quick question:", error);
//       addBotMessage(
//         "Oops, something went wrong! Could you try asking again?",
//         2000
//       );
//     }
//   };

//   const getServiceResponse = (service, detailLevel = 0) => {
//     const responses = [
//       `We offer ${service.name} services! ${service.desc}`,
//       `For ${service.name}, we typically use ${service.tech}.`,
//       `Our ${service.name} projects usually take ${service.timeline} and cost between ${service.priceRange}.`,
//     ];

//     return responses.slice(0, detailLevel + 1).join("\n\n");
//   };

//   const handleServiceSelect = (service) => {
//     try {
//       setSelectedService(service.name);
//       addUserMessage(`I'm interested in ${service.name}`);

//       setConversationContext((prev) => ({
//         ...prev,
//         discussedServices: [...prev.discussedServices, service.name],
//       }));

//       addBotMessage(getServiceResponse(service, 0));
//       setTimeout(() => addBotMessage(getServiceResponse(service, 1)), 2500);
//       setTimeout(() => addBotMessage(getServiceResponse(service, 2)), 5000);

//       setTimeout(() => {
//         if (service.name.includes("Mobile")) {
//           addBotMessage(
//             "What type of mobile app are you planning? Is it for business, e-commerce, social networking, or something else? 📱",
//             2000
//           );
//         } else if (service.name.includes("Web")) {
//           addBotMessage(
//             "What kind of website do you need? E-commerce, corporate website, web application, or a custom portal? 🌐",
//             2000
//           );
//         } else if (service.name.includes("Blockchain")) {
//           addBotMessage(
//             "What blockchain solution are you looking for? DeFi platform, NFT marketplace, crypto wallet, or smart contracts? ⛓️",
//             2000
//           );
//         } else {
//           addBotMessage(
//             "Could you tell me more about your project requirements and target audience? 🎯",
//             2000
//           );
//         }
//         setChatStep("details");
//       }, 7000);
//     } catch (error) {
//       console.error("Error handling service selection:", error);
//       addBotMessage(
//         "Sorry, something went wrong! Please try selecting the service again.",
//         2000
//       );
//     }
//   };

//   const handleSendMessage = () => {
//     if (!userInput.trim()) return;

//     try {
//       const message = userInput;
//       addUserMessage(message);
//       setUserInput("");

//       const newContext = { ...conversationContext };

//       if (/budget|price|cost/i.test(message)) {
//         newContext.mentionedBudget = true;
//       }

//       if (/time|timeline|duration/i.test(message)) {
//         newContext.askedAboutTimeline = true;
//       }

//       if (/portfolio|examples|work/i.test(message)) {
//         newContext.requestedPortfolio = true;
//       }

//       setConversationContext(newContext);

//       const response = generateAIResponse(message, newContext);

//       simulateTyping(() => {
//         addBotMessage(response);
//         setTimeout(() => {
//           const followUp = generateFollowUp(newContext);
//           addBotMessage(followUp);
//         }, 3000);
//       }, response);
//     } catch (error) {
//       console.error("Error sending message:", error);
//       addBotMessage("Oops, something went wrong! Please try again.", 2000);
//     }
//   };

//   const handleWhatsAppRedirect = () => {
//     try {
//       const conversationSummary = chatMessages
//         .filter((msg) => msg.type === "user")
//         .map((msg) => msg.message)
//         .join(" | ");

//       const message = encodeURIComponent(
//         `Hi KatchinTech team! 👋

// I just had a great conversation with Alex, your AI consultant. ${
//           userName ? `My name is ${userName}. ` : ""
//         }

// 🎯 **Interest**: ${selectedService || "Your development services"}

// 💬 **Our Conversation**: ${
//           conversationSummary || "General inquiry about development services"
//         }

// I'm ready to discuss my project requirements in detail. When would be the best time for a technical consultation call?

// Looking forward to working with your expert team! 🚀

// Best regards,
// ${userName || "Potential Client"}`
//       );

//       const whatsappLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
//       window.open(whatsappLink, "_blank");
//     } catch (error) {
//       console.error("Error redirecting to WhatsApp:", error);
//       addBotMessage(
//         "Sorry, I couldn't connect you to WhatsApp. Please try again or contact us directly!",
//         2000
//       );
//     }
//   };

//   return (
//     <>
//       {showAutoPrompt && !isOpen && (
//         <div
//           className="fixed bottom-20 right-6 z-40"
//           style={{
//             animation:
//               "slideInUp 0.6s ease-out, float 3s ease-in-out 0.6s infinite",
//           }}
//         >
//           <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl shadow-2xl p-4 max-w-sm border border-white/20 backdrop-blur-sm">
//             <div className="flex items-start gap-3">
//               <div className="bg-white/20 rounded-full p-2 backdrop-blur-sm">
//                 <Sparkles className="h-5 w-5 text-white" />
//               </div>
//               <div className="flex-1">
//                 <p className="text-white font-bold text-sm">Hey there! 👋</p>
//                 <p className="text-white/90 text-xs mt-1">
//                   I'm Alex from <strong>KatchinTech</strong>. Ready to build
//                   something amazing together?
//                 </p>
//                 <button
//                   onClick={() => {
//                     setIsOpen(true);
//                     setShowAutoPrompt(false);
//                   }}
//                   className="bg-white text-orange-600 px-3 py-1.5 rounded-lg text-xs font-bold mt-2 hover:bg-white/90 transition-colors shadow-sm"
//                 >
//                   Let's Build! 🚀
//                 </button>
//               </div>
//               <button
//                 onClick={() => setShowAutoPrompt(false)}
//                 className="text-white/60 hover:text-white transition-colors"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {isOpen && (
//         <div
//           className="fixed bottom-20 right-6 z-50 w-[380px] sm:w-[400px] h-[550px] sm:h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
//           style={{
//             animation: "slideInUp 0.4s ease-out",
//           }}
//         >
//           <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-4 flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="bg-white/20 rounded-full p-2 backdrop-blur-sm">
//                 <Bot className="h-5 w-5" />
//               </div>
//               <div>
//                 <h3 className="font-bold text-sm">Alex - KatchinTech AI</h3>
//                 <div className="flex items-center gap-1 text-xs text-white/90">
//                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//                   Online • Development Expert
//                 </div>
//               </div>
//             </div>
//             <button
//               onClick={() => setIsOpen(false)}
//               className="text-white/80 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
//             >
//               <X className="h-5 w-5" />
//             </button>
//           </div>

//           <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-orange-50/30 to-yellow-50/30">
//             {chatMessages.map((msg, index) => (
//               <div
//                 key={index}
//                 className={`flex gap-3 ${
//                   msg.type === "user" ? "flex-row-reverse" : ""
//                 }`}
//                 style={{
//                   animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
//                 }}
//               >
//                 <div
//                   className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
//                     msg.type === "user"
//                       ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
//                       : "bg-white border-2 border-orange-200 shadow-sm"
//                   }`}
//                 >
//                   {msg.avatar}
//                 </div>
//                 <div
//                   className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
//                     msg.type === "user"
//                       ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-tr-sm"
//                       : "bg-white text-gray-800 rounded-tl-sm border border-orange-100"
//                   }`}
//                 >
//                   <p className="text-sm leading-relaxed whitespace-pre-line">
//                     {msg.message}
//                   </p>
//                   <div
//                     className={`text-xs mt-1 ${
//                       msg.type === "user" ? "text-white/70" : "text-gray-400"
//                     }`}
//                   >
//                     {msg.timestamp.toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })}
//                   </div>
//                 </div>
//               </div>
//             ))}

//             {isThinking && (
//               <div className="flex gap-3">
//                 <div className="w-8 h-8 rounded-full bg-white border-2 border-orange-200 flex items-center justify-center text-xs shadow-sm">
//                   🤖
//                 </div>
//                 <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm border border-orange-100 shadow-sm">
//                   <p className="text-sm italic text-gray-500">
//                     Let me think about that...
//                   </p>
//                 </div>
//               </div>
//             )}

//             {isTyping && (
//               <div className="flex gap-3">
//                 <div className="w-8 h-8 rounded-full bg-white border-2 border-orange-200 flex items-center justify-center text-xs shadow-sm">
//                   🤖
//                 </div>
//                 <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm border border-orange-100 shadow-sm">
//                   <div className="flex gap-1">
//                     <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
//                     <div
//                       className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
//                       style={{ animationDelay: "0.1s" }}
//                     ></div>
//                     <div
//                       className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
//                       style={{ animationDelay: "0.2s" }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>
//             )}
//             <div ref={messagesEndRef} />
//           </div>

//           {showQuickQuestions && (
//             <div className="p-4 border-t border-orange-100 bg-white max-h-48 overflow-y-auto">
//               <p className="text-sm text-gray-700 mb-3 font-bold">
//                 🔥 Popular Questions:
//               </p>
//               <div className="space-y-2">
//                 {quickQuestions.slice(0, 8).map((question, index) => (
//                   <button
//                     key={question}
//                     onClick={() => handleQuickQuestion(question)}
//                     className="w-full text-left text-xs px-3 py-2 bg-gradient-to-r from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100 rounded-lg border border-orange-200 transition-all duration-200 hover:shadow-sm font-medium"
//                     style={{
//                       animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
//                     }}
//                   >
//                     {question}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {chatStep === "services" && (
//             <div className="p-4 border-t border-orange-100 bg-white max-h-64 overflow-y-auto">
//               <p className="text-sm text-gray-700 mb-3 font-bold">
//                 🚀 KatchinTech Services:
//               </p>
//               <div className="grid grid-cols-1 gap-2">
//                 {services.map((service, index) => (
//                   <button
//                     key={service.name}
//                     onClick={() => handleServiceSelect(service)}
//                     className="text-left p-3 bg-gradient-to-r from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100 rounded-xl border border-orange-200 transition-all duration-200 hover:shadow-sm group"
//                     style={{
//                       animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
//                     }}
//                   >
//                     <div className="flex items-start gap-3">
//                       <span className="text-lg">{service.icon}</span>
//                       <div className="flex-1">
//                         <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600">
//                           {service.name}
//                         </p>
//                         <p className="text-xs text-gray-600 mb-1">
//                           {service.desc}
//                         </p>
//                         <p className="text-xs text-orange-600 font-medium">
//                           {service.tech}
//                         </p>
//                       </div>
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           <div className="p-4 border-t border-orange-100 bg-white">
//             <div className="flex gap-2 mb-3">
//               <input
//                 type="text"
//                 value={userInput}
//                 onChange={(e) => setUserInput(e.target.value)}
//                 onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
//                 placeholder="Ask me anything about development..."
//                 className="flex-1 px-4 py-2.5 border border-orange-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
//               />
//               <button
//                 onClick={handleSendMessage}
//                 className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-2.5 rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-sm hover:shadow-md"
//                 disabled={!userInput.trim()}
//               >
//                 <Send className="h-4 w-4" />
//               </button>
//             </div>

//             <button
//               onClick={handleWhatsAppRedirect}
//               className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-bold text-sm hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
//             >
//               <Phone className="h-4 w-4" />
//               Connect on WhatsApp
//               <Sparkles className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="fixed bottom-6 right-6 z-50">
//         <button
//           onClick={() => {
//             setIsOpen(!isOpen);
//             setShowAutoPrompt(false);
//           }}
//           className={`relative flex items-center justify-center h-16 w-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 ${
//             isOpen
//               ? "bg-gradient-to-r from-gray-500 to-gray-600"
//               : "bg-gradient-to-r from-yellow-500 to-orange-500 animate-pulse"
//           }`}
//           style={{
//             animation: isOpen ? "none" : "float 3s ease-in-out infinite",
//           }}
//         >
//           {!isOpen && (
//             <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
//               <span className="text-white text-xs font-bold">!</span>
//             </div>
//           )}
//           {isOpen ? (
//             <X className="h-7 w-7 text-white" />
//           ) : (
//             <MessageCircle className="h-7 w-7 text-white" />
//           )}
//         </button>
//       </div>

//       <style jsx>{`
//         @keyframes slideInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default KatchinCareChatWidget;

"use client";
import { useState, useEffect } from "react";
import { X, Phone, Sparkles } from "lucide-react";

const KatchinCareChatWidget = () => {
  const phoneNumber = "+91 9654983297";
  const [showAutoPrompt, setShowAutoPrompt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAutoPrompt(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppRedirect = () => {
    try {
      const message = encodeURIComponent(
        `Hi PM soltuion's team! 👋

I'm interested in your development services and ready to discuss my project requirements. When would be the best time for a technical consultation call?

Looking forward to working with your expert team! 🚀

Best regards,
Potential Client`
      );

      const whatsappLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
      window.open(whatsappLink, "_blank");
      setShowAutoPrompt(false);
    } catch (error) {
      console.error("Error redirecting to WhatsApp:", error);
      alert(
        "Sorry, something went wrong! Please try again or contact us directly."
      );
    }
  };

  return (
    <>
      {showAutoPrompt && (
        <div
          className="fixed bottom-20 right-6 z-40"
          style={{
            animation:
              "slideInUp 0.6s ease-out, float 3s ease-in-out 0.6s infinite",
          }}
        >
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl shadow-2xl p-4 max-w-sm border border-white/20 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-2 backdrop-blur-sm">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold text-sm">Hey there! 👋</p>
                <p className="text-white/90 text-xs mt-1">
                  I'm Alex from <strong>PMSoftwareSolutions</strong>. Ready to build
                  something amazing together?
                </p>
                <button
                  onClick={handleWhatsAppRedirect}
                  className="bg-white text-orange-600 px-3 py-1.5 rounded-lg text-xs font-bold mt-2 hover:bg-white/90 transition-colors shadow-sm"
                >
                  Let's Build! 🚀
                </button>
              </div>
              <button
                onClick={() => setShowAutoPrompt(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppRedirect}
          className="relative flex items-center justify-center h-16 w-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-yellow-500 to-orange-500 animate-pulse"
          style={{
            animation: "float 3s ease-in-out infinite",
          }}
        >
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-white text-xs font-bold">!</span>
          </div>
          <Phone className="h-7 w-7 text-white" />
        </button>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </>
  );
};

export default KatchinCareChatWidget;
