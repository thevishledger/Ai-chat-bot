"use client";
import { generateTextAction } from "@/app/actions/aiAction";
import { useEffect, useRef, useState } from "react";
import ReactMarkDown from "react-markdown";

type Message = {
  role: "user" | "ai";
  text: string;
};

const modes = [
  {
    id: "simple",
    name: "Explain",
    desc: "Concepts in simple words",
    style:
      "Explain in very simple words, like teaching a beginner. Use one small real-life example.",
  },
  {
    id: "code",
    name: "Code Help",
    desc: "Code with a dry run",
    style:
      "Answer like a coding mentor. Give short simple code, then a dry run with a small example. Keep variable names easy.",
  },
  {
    id: "exam",
    name: "Exam Prep",
    desc: "Points and tables that stick",
    style:
      "Answer for exam preparation. Use bullet points, a small comparison table if useful, and end with 3 one-line revision points.",
  },
  {
    id: "write",
    name: "Write For Me",
    desc: "Applications, emails, essays",
    style:
      "Write it ready to use. Keep the language simple, polite and professional. Give only the final draft.",
  },
];

const languages = [
  {
    id: "simple",
    name: "Simple",
    style: "Reply in very simple, easy English.",
  },
  {
    id: "detailed",
    name: "Detailed",
    style: "Reply in clear English with full detail and examples.",
  },
  {
    id: "short",
    name: "Short",
    style: "Reply in short, crisp English. Only the key points.",
  },
];

const readyQuestions = [
  {
    title: "Explain recursion simply",
    question: "Explain recursion simply with an example",
  },
  { title: "How does HTTPS work?", question: "How does HTTPS work?" },
  {
    title: "What is Docker in plain English?",
    question: "What is Docker in plain English?",
  },
  {
    title: "Difference between RAM and ROM",
    question: "Difference between RAM and ROM",
  },
];

const features = [
  {
    title: "Simple English answers",
    desc: "No heavy jargon. Every answer is written so a beginner can follow it.",
  },
  {
    title: "4 smart modes",
    desc: "Explain, Code Help, Exam Prep and Write For Me. The right style for every task, in one click.",
  },
  {
    title: "Built for students",
    desc: "Concepts, DSA dry runs, exam points — understand it, don't memorize it.",
  },
  {
    title: "Free to start",
    desc: "No signup, no card. Type your question, get your answer.",
  },
];

const examples = [
  "Ask anything... like: explain recursion",
  "Try: difference between var, let and const",
  "Try: write a leave application",
  "Try: binary search dry run",
  "Try: what is an API, in simple words?",
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    line: "For everyone, forever",
    points: [
      "Everyday questions and answers",
      "Simple, detailed and short styles",
      "All 4 modes included",
    ],
    highlight: false,
  },
  {
    name: "Vishly Pro",
    price: "Coming soon",
    line: "For power users",
    points: [
      "More questions, faster answers",
      "Ask questions from PDFs",
      "Saved chats and history",
    ],
    highlight: true,
  },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [chat, setChat] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(-1);
  const [exampleNo, setExampleNo] = useState(0);
  const [mode, setMode] = useState(modes[0]);
  const [language, setLanguage] = useState(languages[0]);
  const chatBoxRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setExampleNo((old) => (old + 1) % examples.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("vishly-chat");
    if (saved) setChat(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("vishly-chat", JSON.stringify(chat));
  }, [chat]);

  useEffect(() => {
    const box = chatBoxRef.current;
    if (box && chat.length > 0) {
      box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    }
  }, [chat, loading]);

  async function askVishly(question?: string, showText?: string) {
    const finalQuestion = (question || prompt).trim();
    if (!finalQuestion || loading) return;

    setChat((old) => [
      ...old,
      { role: "user", text: showText || finalQuestion },
    ]);
    setPrompt("");
    setLoading(true);

    const fullPrompt = `${mode.style} ${language.style}\n\nQuestion: ${finalQuestion}`;

    try {
      const answer = await generateTextAction(fullPrompt);
      setChat((old) => [...old, { role: "ai", text: answer }]);
    } catch (err) {
      setChat((old) => [
        ...old,
        {
          role: "ai",
          text: "Something went wrong. Please try again in a little while.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function copyAnswer(text: string, index: number) {
    await navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(-1), 2000);
  }

  return (
    <main className="relative flex h-dvh flex-col overflow-hidden bg-[#07030F] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[130px]" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAIAAAAErfB6AABFaklEQVR42r29edhlVXUmvt61z3Dv99WEUFUUVSIiIlQVgwhSBXRMoh1jYvrR7k5M99Od7ufp7t/T/TMtiqiAAziQKBgNJnHoxHlAkACCoqhBQATDLPNYRUEBVVBFAfWN95yzV/9xpr332fvcW7Td92Go+r57zz1nD2uv9a53vQtTw5VEICECUfk/IfeF5k/S/r37NiKCtO/2vsG6YPnmwJc6X91cuPedYl67/4Llm8ffJJEQICJwR8B3zXFPLe4dUM8w1t8l44ZR0L7dfjER0LxVzGtZb6+ejtA7u9XFyH5vcOCqN4P6XkLtu5xHFXtE6m8E9Yy3BObFfQtI6ksBzU04TyXVQ8C+tWoixXnq8rrVZSU0u0LtfHRH0PM40syO53kkIiKRcUudCGJscgoMmkDGDK/vc8HnBEm5eZq3Sd/uhoigs0ng+9Z+G4N6nEUI6HmI6g5JxJ4K8X1veTEQNE3yCoy2O9/o33IERs9Ws/aEoH9Eyrt3lpZvZ4zftO01e2fKnRKgZ2HV3wtgjKmnZguhNeDitaLV9sVE9hmAa6G976r25Ji3tXcpvd/LIr0jUv5CSsMhvV9ovX/86TfJFneXh4w/p8cug3LH9Z6UAmMfhmxps+BFAguaPJt43KquzHj5p8kGB71DxsFxETIOA+sc7n0GhG3xhLdF7t5tLwC/gbE8NhlzlIuIe/WAhzDmRptHxfiFBRrjnO7j4Mgk5yBARFHflhFM+pXSc2zYNy4TbDaUNmPCbe38FeP2DyAv0VK45+OE5kdCdtl2FtDYAkH/eE84NIJ6B/eegpO/xt/UhEMi9Bt+YdIH6fWpHPOCiVY99bzTOlrKsXE8mZe0wa1Dk8fvypf8EnOdgvZ1vfwGXxOfZyKTLTeZZCFOaK+smRaZIPCQyR4ZfRPcY1Um3mWYZL15x156/yzjriYvbSVOeChPfil0XWEZi8Kgz8EB9vGxhPfRCsAP5fwfDR/61r4Hyhp7NdC+GR/8Jh5EuktWxLvrx24SCU7XPhtU8Es60P6vvj+0gLCPF8T/owPeCbRDkFIDiBCoP+bs2137/OJ9H/qeUZLJbkz2fWLkN7HJLBRj4qNb9t34ix/BgINmYwJj0Hw1JvYs5KVNsEywlgKIg0y4EqV35MUXFclLGu59st4InybiuxPQmJNykoNGbHuA3nuTnuvzxIGE/Q5MYq/MwF7GTBtCiEHPkd+9afjyDZjMCQ6BeRK+CDzTjP4VZhgQyKTrcrLR9g4s++5J+nbY2AXa3H2F+aFvlEvD5R5J4l8swLhUhrR7KQx4VA8AECQ8hWLcoXcDOD4Byhf1Zlur7Tlh2GhktMZEvB7/pPpp1OvOuGNcQbMT+Qd4SQehdE2FBC+IzrQZeeZeAM/6KBDEUoNpViOTXV8zcJ/G8YnOxpQ+8wcLWsOYCyLkZGEfjiQZ5/1J6S1OBn+MtzYOYCThT9v448RAX19uW9DjWLYbULpOsdddgZRWbRL/QVzMt++wkF6fhNtDvef7pN63Mj68gYlISwjns6d6LHwt3lGzfjqRZ+xQEvpxIRhZibDVgnMcS+A4lPb/wRWOEEDcmVpYDJaeqeN+qAsgQgmgeE9ecS0ffFiFc1vSrvvx0WBrsyVwRWmv2Ngz6b3gOBelOnalzef71w+6q8Xr5KMZynZB9NB8PJQPhAIOmIssGAdLwBijPXEDA4eatiLNiuobYhE3C4nw7nEf3+czl0dvSTry+7DuySgyzmw4qVgReO1v55CH9OxHWFvZu0wh7aGre6GHOl/c6xaX8wIem5wH+qGBcvVA6oUAmcA8iml4e+24ZzLEBXuF2oEbF3OPj1Hd2XQ2vjVnYYvrP4f7UCrpepihB8EkWECZf4x63ZE6ovhN4UjSHukI4sxCBJGJwr72bRORESaCs+tMqtiHROBMHOOUNFZtAgAfNBHaXLHjeualWifl4uRxgdhYGE+I+jPtXe4jiiLXWgdAu33CEfcJiJMxuX7yHnuhCH7s3bZbX0S0FGPAxeruxuXKKoas0DiyVfkbnhSJcgMcUCD+D39ftZKLonj5y9clSZznxb7lv4gmwHL7eHKejS7eOLk7duLZa818SB+BT0vOxPsP12rR/QRWmXB9C6z4xvOX9uBg/zNIKEIUz/adMD6pDmHJ83zNgav/7vOf3X///UeLI8NDln209f0GfLKkIZyz2c64i3TMsXRD4U4w13p2hc6Hatl/OvaTB04fWhQZ/o8SReh3KQCP1eHQl8h4k4h9SGAZuz+J41tvvfPwww/7wVUXH3Hk4fPz8yINk8FzVnVIDvBnNcS78iY4OGorasRkCMOAGAfMtfs6KxZXTR36gTd864iVr39w181KxUGDL2Oh8j473PPat3ywyITbqAc5AphHo/yrX/n2cccd+8MfXfLmN//u/OKMiA4Nfa8ZR9dI2GkWGYNd961X7PvZ33xEL2SzR+5/0gffcOFr15x8/baLFopZhvJHvUFXvn+mu5xs6ZngLpJq2Ryx4nrYSzt0/kmA9ogkia+66idPP73j5S9fd8k/fvvP3/nfR1lWFNoJYvzgGSYcaw9kUBoDERGPse1Zm9Xj1Iw4hNZi+V8tepTNn3LwO0478esHTb36mZlnb33y6kjFRFSvYxkH/2JSAykuLuV8SMXRtBV8BtATWGvciR/EZ8G6Xlj7NjDvfm73Ya965fEnHJckyR/8we+vWLH8+ut/mY1yVso+YMKxisdmSgdCEXuGUKV9Jjv9egutfNVwQCEFiN9+xPv+4/q/GPCQoW57+sc/2/oNxco4MmGnKxAGJvsjO6e2xlM6wR3YXcZxhXpK6exMtScv23rUAL79nYtGo1H5kVNP/f8vuvjrBx20ZnFhFPSY0D3wAkYVPRtiIiKEB2v0R8HW4s51tiw54J0nfv5P1p/FgCYZ5dl1Wy/WknWWQs/yQsf360dfYc+3x0SLvdm8o2ase3QnG/6tHn4lSXzbLbfffvsdzVvf8pZ/+YOrLj7hhNfOLcxq0Vach5aMHGSmV7D5JIEb6iIlk4UMb8BkmC3pbCmLU5EV8+uWHnn6Kd8++eA/1jICRCHa/uKD9+26QXFs+RMTZvBgIoA9DkH91D5nhV0EMURdgLEOQnNY/ozH+WFlNTJ4fnH+4osvNX+zYcORV/zgoj/547cvLM4WuqihZue0kgDsIL4nhEVya4hRBoQjCOMYYxK91Ts1yUI+s2Hl77735O+8asXrFrN5QKCgFN/89BWz2fNoUzEm3SAMckJc7wh++1yeOe0wdQZcxfF0eDLQkGA6aeruEVJTOBq8KBzzVUch8bPP7P4P//Edw+GwcYKmp6ff9rY/yrPilzfeJERKKd++Ea/1rirkrGroTkErPFPnxcLr0p3aSoqAPFGTpiLX2e+84r/956M/uzzeP5cRExjEihdk5pt3nb139BxzZNUWirFnDNqAmaGSvjt0klQtwgrXOUA9wdILvsMgO0kXlYcRaQP9MF+9k0CklHp21+5jjzlq48b1ZryrlHrjm37nFYccfN21N8zNzUVR1AtamEYWYVcR9fcK6rEzqontFQP7ar5zuPxZIVnMU//2yLP/1as/kHCkKQeBASbESXzP7ut+/PA/KDCZJanW9q3IJ1L9VMyiePjhCZgbz6gK6yZFytqknhx1u5JMcM7vY5ZWSERn2Uhr3ZdjMdeD0IXfuUTaujA0M/1nf/bvL7v8wsMOe9Xc/IIx/eKZXQnF/t4guEZ8qwSYExfYhbkiNnBi3UOuRy8bvvx/vP7Lbz7sfwjlmgqqgzAhiNANWy8rJENNPpf219KAyWjGjgpNRZMpBPXmMywaiVO6bUUuHCZlWusankybg3qIiCjmV7xiXRTxwsLCwsJinhXV8zb/wDpGkyS+/vob7rvvARNva2zTKads/uFVl7zxd39rbm5WRBtACyZDLmE7VmiHA9I5e+skjNgEWHFgnvLvOivmD93vhFM3f+uY1W/K9AJgkBm0QHjn3sfu2nGt4qj86mYYpJlkERFdSJbrhUKPFAb7JYcopO2ulED20yVz9ihbwIyDHSNg1HyjJ78M82zOi/ycj37kQx98/9HHHrV69Uqt9czMzMzs3iwf6UIDDAKDjTp72jv7wooVy9/4xt82NnF7ru+334q3v/2tz+x89tZbb2UoMKMt1jdIWzKOQUBtyScEPRS+AM9OGiutdTEq5o8/6N/8l+M+v3Jw8ChfKJ131cbZHCO5Zuu3/vmp70ccVzuDUW9grSUr9EhIJ7z0gKnDD1vxxuMP+k+/c8j7Vy858r5dP5RJapDQtVVu7FM5c1ODVWPSmW4c7d0i1ZuzLDvuuGOv/ukV09NTWhcvvjizZcuWO++46+abb7njjl9v3frYiy/OiiYVRUqVT0xZNjrs1Yf+6p+vXb58WRgilfPP+8zZZ5+bZ5IkifGN4o3uvfZoosJfK8/quayWTGv9plf++VsPe38SpYSsDLYYwiAGExEL6yL72I1v3fLCHYkaCEoAS2vRpCXm6eXpwWumjl47ffxBS45ZueSQQbws4kSr/Ot3vWPrnp8rTsc/i4xNtVXHUTPB4kPgEAA34EZQNTUAhMWF0ef+5vz/+v/959nZWSIws4oUCWbnZp9+8ql77rn35ptvu+3WXz/00EO7d+/SVDBFmorLLv3u297+R/0Pduk/fv/P//z0Z3buGgySFtFHSQ/orbBGl3xKgSfqgzBzPRqoZf/6iHM2r/l3hLy0+lxbJIZWYDDHlNy98+d/edPbCSIgpngq3m+/9NA1U0evWXLsquGRy+N1CZaWiiysBCzDdPquXZd97/7/zqz2vXpKevZeaAdLbyGhzXaA5R3nWX7ooYde/bPLly1bludlLEsAFHMURVEUMWN2dm7bY0/cddc9N9988x2333nPfQ++8XffcPH3vqEMnLKbSgJwxx13/df/8s4777hrOBwYJXwQbwxcxtslGUawL4Nl3UDpf+R6tHr61X+6/rzD9zs51wsAuHJgmFmYiEGKwUolUfyFm995/bbvHTi9fs30a1++5PVrpo9enq5LeJqEtOSF5EIFgRQAJqWU8Ohrd//JkzN3KMQiXhM9DrOsTiAB/BMcMsjoTb94zAeE5hbmPvKRM9//gdPm5xfKKNwMn8qLMrNSEYCFhfmdO5/Z9ti2N/z2KU1AHMoVAtixY+c73/neyy69Ik0SZp7QRL+kV1OxWWR6dOQBb/p3R593QHJIXiyUSTGwMBEgDGYCQ5RipTin4tpHfpHoVcujgxM1BbBIoaVgEiJoCEgTCRRABJZYTd284ys/3HJGrNKOnttLoEJYU9M4WQgkzgw+BmBwInsxeqEHH3zoj/7VH65YsZxIGAC1y7IinGidF0WR58y8334rXnnoIUopZwd3y90BLFmy5G1v+8OF+fkbbryRhIDq8uWN1Ut4EqR+ohy7SJEXC5vW/tm/3/iZZfHKvMgAYlRE0gruRCUox0zM/OKscHHwlNofxJoKocKoqKnACQYpFlZgxDP5s1c+8t7F4gVAVZADwvZyIkYAvNkk8s109+Ohnd0ezGB+7vndaZK8+c1vKoqCPEldaVOOgGid57nWOkkS840VobP+b/OrKIp+7/feuGrlAddce93i4iiK4pbqCEwwHNLxEMnLrMt1xoj+4FUffMuhZ0ZINBUAyl2L6o4EVWDAAJgBwo492UKWE4uJbxj/A0CIhBmsMIinb3zqi/fsujxSw6paagztYxJPwprgqXEfqP0Ts5IMLhHAMsFEitWDDz7yh3/45pWrDygKHThXjIkHtNZxFCmlvDoV3Y+fcMLrjj/+uBtu+NXuZ59r0a59pQmEeRq5jJala95xxGc2rfkPRLrMZICEuJY/Q1txpqQ8jWl+RM++WFR7uykYqFGaavsqARMz4ijZW2y/8uEzMz0HqEq5rpLYgw3t9pyMYgIfRgEcygleYvlK5M8UBcjR4vktABArtffFmTzP3/rWP8jynOwJRv38MOrEytWRJEn9u3bjhmbrVa869C1v+Zd33nn3E49vZ8WhVRzewQjBJlr02qXH/NkxXzx8xb/I9SKV+DIJN3uXGCAwMYgBgEHCzM/tLWZHwtWTgUClE1IbdgITswBghSQe/HzbBQ8997OoDI2AJmPd62E5WxmdP7dvYwfM7clc+LgG8FEaqu2cpun3Lr7slltuS+LY4wl0pR2BLCu01oZD2FsQLkJEhx9+2Hcu/IdVq1cWeWGlUdHDGAQFmSmlY6VTtfQdR3123ZKjMz1PXEldVEh29UkRcjLCyHN6cb5Am5OUCuJo/A8G1wOoEO+cfeD2py9SHNdmER5WjJvB81YHwcnoNulqbuk4FKrdM8yzh6zi0A/aXBGYXnjxxc98+nNFnvspFIBRqyYgEpHRKAvZ5JDRXrtu7THHbMzyzFhevXWZRmJRrFKMym0udH7A8JCXJa8Y6XliMOq6QCECk1R1u+VJXCbPIMSEuUUZFXUqQNDKJpYmkgEWLk09IJqv3/aFvdkOkDLyD2g1G9B4pOPImPU7xcW2ShPTKMsFkz/iIeQ0aLzUWYiyFIZbPbFBmlx11Y+uvfYXcZyKWVgK41yx8+5Zlu27lgyduPl4LbmZczPJw04iq0kJ26oC7ds05WuXHqNoYMoFg4jbTzYJO2ljA/CL843an25p06DKF1MCEDGYKeLkib233PXsP5aBrwMgl2l1WIisL2dTZt+ZPKNab7moXSBCYUiyTWyZe7ecDFB9yNSrsKyuEK2FKC/mP/3pC04+ZTMzG2F4y6ezxDCBvNBFUUSR2qcJ3rz59XGU6HIpIsRbhJkpQ0hjEATig5e9DpqERBrjJ3VoVONnRCDSIqQAgBYzPbuoucmGwzx8pJpjImIGWFN+/fYL5vM9EQ9BBZhL56gdF12VvABQiMlhs5hZYLOEVVxUK2ptvwTQDOvQMU9OeeWhBytWIhrMgAKDGsKiiC6K0rV8Zuczt992x0knb15cXDSTnWKXTtT5WRlloyga7hPqtHHjhtUHHrBz5+44iicKbxEqUxMiGUbL104fJVTU6txlaGRTn6SiljGEwAD2LhRaGr9KDAEIIRCYAAEzAxHHO+bu3Js/vnbp+tLVYKjyInX5iojWWjQTAN41v12LhsAZvZZK2XJf3ZRDFBDU73hPArFSpTIaLf7pn/7bM848Pc+blKe7K2p3XwBkeYaWHOGKRTWHCBGNRvlwMImqW7tIVq1auWHDhqee/HkSxSL9NXx2sbHjdgBaFwdMH7ZisE6kcZekyqsal6l2c0mHEioK2TtfV+JUZq0iSAAC6DKmYgAQQfaa1Ud8ZM2PdC5aCyAg4QjMzDVyIppES8qDq7d+5dt3n105YlbmUtozRgLgI8rqQvGDJuAa6bUHp1oaHF1wwed//y2/t3nziZNsmrm5+cXFkTNtje2oFyNERGudZXmSTLIXmygaJ5+06SdXX1N6uhLoJwGHCNvhL4AgpA9e/tpBNK31YsPsETa8elTZFW6ACWB2QRYzA6tqlYM0WMDV/iy/fxjxlIpBTKp+K2uugi2o0itixBxt3XPP9++/oIt9AOStzRRparWl9hvCG1eERBCi0qoontk7d+q7PvD88893eCDtJZrBTtOkNEBCdbZb2hq5Wt6l2vKj0ag/Ouq+Tjp5UxoPWjZmhx4pEqhusRUYmKJXrjhBcYtB1fyeht4oBlMLoiGCvXMuox0AsYB1jU4BRNDEgulYkRbRWqQQFEJaqr8XonVRFCIaoAWa/cbdH3wxezaqtq/Y4ypGxwYxn9TMfnNwW3gInq7hSweDW2+946PnfNJAboMEC6VUmiY1ocKAL6T1AGp0g7I8L4rCUlSv10rIdG/cuH71gSu1Lnxroj/uas2SJhnG+61depSmvDoQa15PhXZXdbctwgNQlsvcoobAYFqWAbCUgAhz64AOI47YSpIRV6hYE+uIRqyiKx/427t3Xp+qKcvmwBu/o8PlkfraPcebRcLyiwkN0vSLX/jyZZdeYUATgsB8pGnCYLF51QaLVJpchQiNRpmT4CoNeGhnr1q1cuPG9VmWB2nirqCAW7kkJFpn+w9fsTxdI7ogu06T2hFBrW5R0XpnFnReaCICM3HD0C7AuuaPVj+LQMMUurFfjXcNC1eLkdz59LVX3P83kYrc4nGZTFiunsNw8ZnAlmMIqJAwiiI/7bQPbH3ssXICysjYe0lmTtNEtHTFNKrHlTYvP8ryZpV0/9u12wA2bT6+kEzceD+4XztyWVTo/KDpo2KaNqIBSNNCwbXtVfgzM1cYkEQFfICL0gGv5xgESmNiFjTMO10To+oshBCY4ufmd37tjrMWilkQi7dCTiaA2cMF4EHVE99ykTiOH9u27fTTzsoNxCqEIadpEinVgxA351tRFFmWO4h0CJcuf3jiicfHKrIJ8PsmewzCy5e8VorKz6/cKBP6shVtAFrI9CgXNLAzCSAM3SbBK+cZMfNU0koLVnx1MRQXqiAcF9338W0v3B0hJg8fdt8ICzwudTzRr4bp9GWXXfmlL37ZcOcklBRKB4mnbRQMGne9e0ajzDmAQ25X+duNR21YtXpllaDchydqDmA9iJavWbJRS17tWLHSQBbmJRV1b+9crqUMdcrDRRMLynQCgIr1ASZJ4yrPWA27JhLdnFFKiAVplP5y+/eue/w7STS0v9GnMEQUKuFs3s/7SA0h3zcBQBInHz37k3fecVc3feu8kiSOIhaPG0QNyFt+Ps8LrYv+hJJ50h+4etWGDevzIrdTC/1bWYzTrXjZ4JD90nUiRTn+GobyYdN2ywAns0JmR0VLBGVhJWCNxi6jnF2KGYNElTUP1JZFofZzhAgxx0/NPvzdez/RJP0DXNEeLVo3P8YB9MB2S7obqFO+p1T03J497/qf75uZmemZjPI66SApR8zApg0ZBKm8F60ly7Ke0Mi5MphPOmmTJgG4g0+F93QNOWnRL196XBotqYI3M09gR1xVZogwv0h5gWqeQGBhrsBNZgITarpsEptq0RUoLUbJNYMzWvzGrz+8a/4JxdG4slaZkErF45gfMEBssY9K9zUYpDf88qZzP3G+1yo2QAGAOI6iSNWUSGldbnvJAlR6xUCw95Wzv08+ZdMgGdiFaNIRJhAvE5EpeuWKE9u5ZLcWSajNCwAiJHsXijJvBBBIo2qHVm9gAQsxKIqQRJDawWhdtrqWg0QiTn70yN/ftuNHiUrDiU4JQI1dCRFpJljCTph42FZWfkOcFgVpkl5wwd9dddWP/XS8do55MEirwIjR+CPV+JVglAiRZHmR5UVoebYV+/WVjz56w+rVq4tCm9lfoMs4c7MuIjIVrzho6YZGTEKkFjaSbh09QFjMZTEr6ktqZgILKkSKSp4lEzHTIKoxnsqZkobMVe6gGOm9u3556QOfrjENWJYNXWss1uzCdGKsOWafekhoTyO815tACNkof/ep73/yyad8kjDtT+I4iuOowbWMqagZKzUMMlrM+lPC5g5euXLlho2vyfI80JGzG/dV415I/rLBK1ak67QUTXamPES6pICyYc3sQqGliXBKLUKApHGbmQCWSFGsmqNeuCNhpKD2Zru/eddZc/kLtY4HuUm3fn6WkIjhyRhTw4bUAsaw9SCBHk9oxc6BeJA+/MijZ3zgI20JWuA1HCSo84ww4JGayiMlOJsV2dhLmVO+efPrC10Ee1E1OdRazUGAkuS5ZsnGGFO6fRaj06sr8iSF6NmRrmayTOY3iUUuV2oFYiSKDVlNqWLdJvcqxKQuffC8R56/LVZpWxLNTRFhj2wpqnQ+t/V/zkk0VmXH7pNo4jkh71poOJi+8MLvfe1r3+q/tFJRHEfNCWkflaiQf4hoyfJ88lh206YT4ohFj1FkJk2tvLUQEdYtfZ0rLIsafnXL2LCQ6ayQaqlAl2FSmQwqZ7fM8MYRRcoMHaFLE1Xv6CQa3rzjip9t/Vqqhg0UKu4h5KfDmCFlSKqbw4Fii0W3vHX0iIZIS88AIhV96KyP3W+UDXpfgzQxaJC1rqlrDDHKJpxglNHw6lUriyLvrlRL7d3056AH0bKDpjdoye2izE6H2xoEmlkoyti4xCPLZCABDFKkFUSRBksSqVo2HAyo6gSqHjpS8c65LRfe81GhwuCXdhKcPoMqfaelmHFwf0NY20AJeiXdpdkQURTt3Lnr3ad+YH5+vncTqzSNtWgxEgKtirFwCScUeZH74QsfKL165foNR+Z5Fop+u1JGWhf7D1+53+DlVOaAqwrTsgKBmkmR+rDPclnIynO3jJZb/ixXOQYhUKy4KrFzStrqtJmm/MJ7znlmbkuk4jZJoesUS4gi5xzibX6so8sHy8nq4HbdJoyBSuL6HLWimcEg/cnPfn7+eX89bhOnirkOf8VwC40lJpKNRpMExETE4M2bT9RlJbW4ASxMTlUzwaTXLn1topYIxOCot/2f7ZHA3KIWrZl1HaNVrPey4qHMKzAjVjDUtSy/mIgiHvxs61dueeqKRA2qdCRc8n43IirdhoCqJTy5gkDqBdSQ9ETEDYjcevv2ILCZEoMkPe+8v/75Ndf2zA0zp2naMkEq5xmim4trERmNcq0nbd530smbknjgtoc0ctBin3FM6uClx4NYbKk30zNDTcUVodnFvM0ClbaZK3UARcJEzIgUM0gMkAjSBgwxp48+f+tlD5ynWLkCydLTGsCUmRU7xe2fwT61WTT0NV+NkJFVbA0FOpO3ML9w6qkfePbZXd65qYGtWKk6beKTcwChKPSEqBYRHX3UxgNXr25BaZiiF3DkzoX0QC07aMkGIU0likyQpoe7WII8ABYznRfS1iZxWRwsChLVkR4zIq6924q4V9pWgRCTmi9e+PY9Z81mexhqYt0utBnWOnoTT5WCmI/MfYkdER/ah4l1nohI0jS9+557P3jWOf4cX7nKwIM0Nf2YBrOsCoBIiGQ0yvqr35vdsvrAVRs2HFnkuiUehlU2tS72G75iebJO69wgs4kQsUgdKzXaKZgbFQ1FErU5ZSJVFToAipWhRCA2r5WASKVXPPzXD+6+sS0npG7DIq9qE1wSMAU0JSumR2+60EqFi6X4WP4VcLFrN+aRMtc09dWvfufC71xs8U0M/19EkjSJlKrjdSswadIJeZ7XcxacWjM3nEvuY925T6clXzN9dKKWOKlyS5Sjft5C9CjPS54GVDPAJVeOmKR0lRXbDkpF8ACIkmjqzmev/umWLyVqYLkDoMm0cduD0MiXO0SAVlKFJ8gX2YRqAzkStwqlbf3VhP0lKMWMMz5wzqOPbGkPtUY7s34NBql9/re2mus6ptJKhyAt88+bNp0QMXfsufgE7dTBy44HGXrrQo4QntSXnR8VWkRx6RJxXdtf6jeUuSKtWIwEc3PsAIDi5LmF7Rfdc3YuI5SglYRy+CEl3JZB1pS2wSdQJ32K757EPnwRlISzGWI+YRzF27c/edppZ2ZZhlZyxmJoJEkcR5GDjDZyNOXcZFkeYnQ4f9541IZVqw5oKp3CAaMeqOUHLTlaS8XRMVtGtOBBmVsgmR/lMErnypxSgyZxVbTPVrja+lgsJJfc/4ntMw9EnPQOOHqdZLGx5T5QdlzPBs8Wtoss+hvUGP7rYJBeeeWPPve5L9gXtjIB9SZ2HLYqdgFQFEXuQ7UMlKC64IEHrt6wcX2eF2HjVFYR5i8bvmJFlQOWqmSk9uTbSJEIRFlOWSGNYi0DikhVdf4Ao/Sf6wFrqbOllU5U+osnvnPj9ovrfFFY4R4TSVnWPFzpYSYx9aePgnmrth7VADi61zGRLyRx/PGPfeqmG28ONHGsMhAiThbMZNyjqU4zj/MO3inMfNLJm6pkgJ/8UGkiHTi9MeGpMokkdWcJNFVpTRwCzI8KIjBXGSMIldnf0kRXFaI+X12EIk4ef+GeS+8/1zB+/X0/vAl4sR9cd6ypePsHj2/Z2Qc9T8RIJRJSSu3dO/Oud53+/PPPo4HnO0llQ7Css2hAWZ43uQf4Xs33nnTSpiSOAxJw9cEDXrfkuAbJMA8yEAxOJAqtF7OinFoqU4FMzFBMzGXpiSAABCmoUTH73fvOfH70tOJIGg4ujc3qizfVVx8THMgTi9le1nqmvi1LZl226WF59Ze6TT6FiNI0vfW22845+y9CjxVHUZIkpkkouYb1kIvWMvK7Wq5JOGrj+pUr9y+Kwr9FQARJ1fKDpo/RUhjdgbiefGl6sjNoVGhN1U6tfStqgCxlackCBlbCQhEnP976N/fuvjZRQxfQCnhVQKc3p8fhsOfFU7ctLO5u7DPOtiWUYIYSRjTmsLcIw3T6i1/48uWX/yD0lYNBysxGjGF8vYAIo8XM52q5I3HgmtWvOeLVHce7tVVaipcNX7nf8GAtRVsYCWnjyxoUFKLFTNjI9DKEufKcmcsCf1i6zDWgHUfD+/dce/WjfxtzijaL0dOkzdit8CHSHf5CTQ9sioBbzdJabwL9ncRrrxHkM8hiZJ1qo+Dv51zZc03yvtM/+MQT271fqRS3hUkweztWtrEodDFB7gHAiSeeoMnuSNWudGgp1i49dhAtrRajoMyfAo3+Y3V7uaZcSz1aUsVFRMxUVlUamw4w9PIUq73Zzovv/XAm88xKoxN02nBDNYxsDGBHTAGdGBtttO2o0Qu3XIBQlldaT5jEIeCJpYsgtopm2GmLo/iRR7eefvpZeeHPAw4GKbhqRyxSWUsTdzBdrZ7XyadsiqOkI4zfANNYt/S1qHlEUvc/Lh+7TsgLiBbzQiqeDRRDgRjMTAywEEF0p9dU3beVL3/wL7ftvSvixMJYJMRGaCda6qS130NCmdQWImmKibs9M5htSrdryloih0kiCjcCNSX9vY0Tah9oamp4ySXf/+IXvxzKQAzSlAzD4fTxNQLivnPl2GOPOXD1al1oe/uWT6VTtWT1YH0lA+xwfKTOJDEKoVFeqn2BUWYDwXU5KHOTw24fsFwbEQ9+9eQlNzz+rSouYluXPainQGYqz4cW14dJtdVRC+h6lg9LXzLYEIiw4MVAz0FxjY3fDhGVAgeRis7+8Lm3334n+Zi5aZowQ7SWps6+QUeBQuv6cO1zRw88cPWR619jHMNtTaOIXpEcvCJZpyW35cdaAL905PNCl4ksAAypBN1LmR0SIirKk8nEHASK0qdnHrj0wY8KdAvaWNGvx4lpIMLSJvTUhglIi7RpVjFq34wFwV1lBstktGgdnK4cDpZJRgUV4O/bbZwrIKIoivbs2fOu/3n6zF4PlRrAIE3EDgDNNy0uZj3bt5xJZrz+xNcVkjdnZKMRI6TXLnltqpZWS6sqxG/3odSzmBWam2Q+QYEiVJoLStWl4GRK8kMhyvXi9x748J6F7TVRklw5/I7JbWI8n0sEByquRAMoeKJXaGoHGBMTpKrPXbM0z9OGXqQrZe6z+bY2OIkM0+Evb7zp3L843xtMJ0miFLeAuiEpVKJaRaH7nSwi2rz59ZGKDMRC6sJndcjyE7nW26+LBqviigbeLbTkugaqakCjzgkSEfJCoAWtoA6IECP5p21fvPvZn8RqaLSk9ua1xBgecxCDq1fsl09buA55fPlg57CzkYGAnk+3BbynENCgR9RvAYEG8fCCv/7C1T/+mXeGBoPEPF7M+mNTcymUWSKio485atWqlVosl1FID6IVa5YeVbOFKvcYjcRcnXrIiyqrqkiYK3CDGayImfNK3x0GuoqE04dfuPHHWy6IOIHRsaSPFGV7Rv265oB3yjwFLAjmg6mhv4lbcuqLysVbTOZMugulVXQCVirLstPec+aOHTu76zqJzQyEeyiNRpmTZujGxwetWb1h/fo8y9Hk3kFa58uTtSvSdS3bDfUDiwikWQh5oRWIVZnSpzLiLXe4CBWFcPXJqg6HoWby3Rff/6HFYi+zMrKz/RW9/Y1e7aO7vxWLTYLlMB7k6bYrInY/MNAYMToLZeyyvhpTfN8DD3ap1GWWbTBITdiyLfgDCq3L3ENP+SGz2nzS6wtdtLZMKNfZ6qkjIpqSht4kbcSNugmK1kSaFIRJKy595spaMzgvNGmCELdRDZjUlQ+ft/X5WyNO7DpcdAhPzq7tpuHLfsPoRXVAFi/I3dChLlZmAU8LC7t1t+PSE5ZAXkCRvPzV1GD4rW9d9NWvfrM1CXWyM46jOOHOXZZzgkVDGS8kb7lp8+sjxWWwhLpU5qDp15FmX0K0PkiBQqQuQmHAIhdqkaIQo+MpCIjV4PZnLv/FE1+L1aA3OQcfEuxRbW/TvaF9WMftCDTB404nU89Gq5ytpkIsULJn7+9gABd6KVZnnXnOvffc5/BDylRj44SbMqwA5VleFEVdzeT/oqOOWr///vtpXdQhgQzUsoOmjimFkoz0rhnos2jShTAqZdjqH0g51XnW6KRVVWkK8TPzj176wNll9yQKV1j6oHsP5wYInjtitugRArrbusaigx3bPKQOdNqfS2e/UujkGJuIjKLo2Wd3nXrq++bn5x3R1SiKkiT2kvxFZJTlBjHZ81qz5sAjjjw8L6p6Fk3Fy4avetnwlULaoHI2RLuSviFaNxrfaFklABhFQVlRc/JAUGBWmvLLHjpn18I2hSj8xOZW69nELZXH+1wNRcz+pWfpcA+Bz8y0ioxhF/wmXjJIh/90zXXnn39Bd+WmaRKQNEY2GuleDR6l1KZNJ5YZBRHRulizpISgNZHVd6jmNQsJad1o5JQSZSj/IZFRXoAsSdNYpb948qt3PvODJl/U61KRubDaqZWmFG8Md7RMBo+TrxPqlo+6iw2tav0+vtDJbEt/dq/8wkE6/KvzP3fddTc4Kd4oitI08Sy3MveQF/2U6VNO2ZxEaf1QvG7pcQz7rDHbWaBK+petGLiUMqxywCi0FFpLq6tBkUq37b39x1v+SqnI7MDVuwd8WIGBW/Q/ju1m9LTkLPWiEdJ/8Cp1GhKrnvALnXwnQi3mLI+vHhRmnptbePepZ+ze/ZzzqUHaphGd643NPRz72qNXrlxZFFpIJzy9ZnqDFm07VhBpdjR03dqT634MldSzUEnerXcbgdR8sffSB8+ezZ7j0jj3+R9Gdqw98ELHYlB3xuKddpteN8mh8gyW1mdFcHaN8N+uuHNiZWkJlyK+cB5tkO2tixRK0+TOX9/1oQ9+zMB3qrkflJtYxCkFyfIxJaZr1hy4fv1r8jwrdLYsWbs8WVc2tqlEFMw4rsY8SoIVG7lKZmSFFFWBRZk6huLo6q0XPLTnl6quzLdKAbqQoycpEPJbXUJSx91BJyKFoctQ6kW3BY9klCGa8atB44BBQfOgXfWcMex8cCcMgJVZ6p79w3TwlS9/47sXfo9gYbhpmiilxKUTQIRCJaZVcQrziZuOz3WuKV89dVTKy6mu023SpGVECyEiDQjq2IgZUFQKd45MYrZQxMO7d/302m1filXSUjkCtefgslQI8FohJ21YM46DriNVSk/k54g09eZd6BOuYmcrAtac/5Y4oNul0qhqlUCQXUOz0iEetTQdet/7PvjII49YWW8gTWNqldpbSxKy0s34bNp8gmIWLWuXnGAIjBnHQy2zQFIet9Js1NJCjzJdaN2opihO9ixuv+zBD+eyUBF9wlo1ALQ50GKrGdppZCOZJ/40fY29SSNcLH4Fv5rSK8FVYiZJAma5DaRaDQsRmzjXQiWwpHY97ILyT3EcbX/yqfe854zMnrk0iRWz2GVade6hj+Zx1FEb9t9/vxhL104fq6VoZdAbGLm+08pzRs3GIYoAElnIpEnNMDGYfvjox5+ZfzDipKH2ICB0KyGc17JwaA9f8eLMsNoz1NVvFExSgY2iTR/OZFCiREK1/S52KuK7p0rJgqRpES7djpFmqwCaGkz98Ic/+Zu//ZK9I3kwTKmjTq5ljKu1du1BRxz56mXRwftPHSKNKi3MQav4zFx1JORKwwysgLlMa60binsSDW7Z8d3bdlwaqykJTltLjXZY6g5ciIbe3OaBhFxIxHKPKguga9ZHQEvHioMNKp20J6+xrvxEDVMuxjgzO6CruOcvuiG1WHQjIE3Scz9x3i0332aeqUkcR1HU6hDV97mYZaZGTjcaPnHzCauGGwbRcimJDLop+WpvhaveKFXXnDL7m2tZzKTumCKRSp6cv++Hj/5l2QkLBF8/dptP1Xou3cNXRNosJJm1yd1NYnADxtEdiGB3PoPnoBavcLZvu3d7eKIDumICArZVEglgdm7+7rvv/eM/eVuapg2awcxZlotASrVQISHSWkdRVPbH8zID5+Znt1y3dN30cSJlhWCpZdWWsDNTzFB1CagiKGbFMrOoc12HqVA5LV5037uf2nuXqjIKEigfmgAsMMZerIy79yIC9M9FB+RpJnhsnyInDuu06HEiP/gw9P6uVXb9VL1C40hteeyxxYXFN//+mxoboJQq8qLQHc6zUMPI7Mhj0dKpFVv/aRUWlxLr0kllIZOYGDPFqtpKiqGYIkamMbPQZBWh1OCabZ/71ZNfj6NhFzntJBa8FGjfweQSKNGbEIZvhD1dgFWkpieBTgJxWPdsF7t2Y4KKhwlWuGJ18823btxw5JHrj2hulZkXs5H5OAwWLUnVldTzRGk0vPeqeH5v2Uhc6mrtyjVkpkRV+7mkTiomZry4WBQiDAhIYfDQnusuf/gMgqm2bT47Jns69IK+XiE7dKYTFOp3BOqmC/tIA+RRfe2IvbQuGCaY0VDJlOermVEU+rTTzti27XEjA6GSOGlqZcuoSdc0j5CgQElmE10zDtDKkaiqBLRCrxRRBCxkspjpsqKMEe/Nd1758IdHepbBFfA1ZtWOLc4b+/Nu/7pQ4YHVoqjyor371gN1w5vZEBfl2LfipskwalTUjse2Pf7+933IjIWGg7SmNrZKN1mWBaF6MWiPaOtMSuc+VrXkRln5yxCimcWyKA0AR8xXb/3U03N3x2WrQZlE6WCSQZHJ3uzUYY9NxYKIuiXSHtjTB5jBNh0hMUUf0CHeHJlfZrMq+hMBMEyn/vGS7//D33/NcIy5xD3qQlwhkjz3l5gaIZWQrScjRIoRUcnIqeriFGQu06O8yiIm0eDOXZfd9vR3YzU0ghtM5kM5+XnxQBzB7S7hPSBhqL/OB/u8zS7kzb6WmDSuIbj4Jt4WQu67+9a5bNLDcRR/5MPn/vrXdzfnRZomdQaiDcP6AuK26rcNXYQkrkGNmllHQjyzWPZMIYV4x9yDP3j4EwQxi0TDfBjnZ/CghP5dG0pRUPjnfc1neWKLKp0kEMKrTNz2H31pUdjmulPGYGAtHKndu5+rVambTZwYSjYkRFmWFS69q8ZHSziy1cOqSjljRtmWjAkRiQLNZMViUVasQFN25cNnP7/4hJEvQtjyYdKmGX4ZSpnsLDdb6UgoZce95tlo6m0VzoU6pTmWR3zetbf7dhP9W6G9px2UUJqm1//ihnM/cX7z5jRNywxEk59qlMQdt7ERCLXoM0IRU8QAETMpFmYSopnFUmyeIh78Yvv/um/X1TGnY+J4SCBi8Y2Zh93kPenQibPR2QbwCdZZ9cEUsMAufg4AQc1ZdKEoQvfE7ayeuhVreOmYELYMkuEFF/ztj3/00yojxkhLzctmIYIDVhqNAiWgm3LJNKoQKS5baijMLEohxKAYw0dfuOGabZ+NVDxmU5pttMYcXt54Cq44QlNZYiV1xG9WPbgWarVZGM5GNw8MI9fQWDl/q9K2Xs2qBfRC1kYdiXgznE6KtrEdAmaMRvl73vP+HU/vbAg9SpnslICrVfVeEE26yY4pRYligBi6RKHzArMLGkDE8Vzx3JWPfmSheBHE0kef8PbPEHcFuDSSsCEEDBNj0vYd4VtL3aG7PbjNRQDBE8Dle3pRG6F2yxpujK8vsa16ZCqai2XuIHU34uaRa7OcDB548OEzzzy7AS8Hw9SpjPZtYhGLUAEipBEiJYpF1ZmGFxd0VjYFjaKfP/HZJ2fujHkQEsuuSZgw+0/7Gq4bhA70K/Yal4INX3dJGDBaJnvsihhp0UAXHPOIFCPMsER02u61Br08WNJmac+Jvw7HvCvz3/Yaw3Tq29+6+JvfuLD8URLHkVK6Vdfyai4BVaF3FcWCaRgxiBW4JMaOcpqZ1wSKVHrPs1fd9NTXIk5lHPpmCkOFIyYhMejmEqpdMHe3k+uDedib2fTO/q2WEsMiZ8CD+1v6nH4GHdeMEBg0d4Tyj4aABTyRg8V0ga0zaXECGGCceeY5DzzwUPnOkj5dE1Qk96p5NMteiwgljCSCUlIBWMDzc0VeaKbouYXHf/ToxzVlbOXcLDe4tVRAoIc6DDe1zc4F+qOaGu91J2rqas8KCDb3B14nHOR2ThNfzFgmrBs9Mg92UZGvxd3D7jVBYrcQDPMVQsXwVq4tjqIdT+849V2nz8/PSyngEkUNJsM+IYC6jBaiQYKpGJESVaqJKizktHehIEaus6se+eiu+UcUxdKuXXcbGP06hPwJUGrSiWIRYwOb3Gjz3TMw4opFizdIk4r4LgF40jDHE0E2NQ8LltCkdEImp+VT0OGE2/DYbR4jQoPB4Cc//dlfffqC8suHw4HhuCPP8sKjElE6MGDBIOaS16IUCPz8XCGCiNJbdnzjnl2XR5yKZQHhZn5gY78+pwk2xtjDMW0pJtI9McXWhwP1q1vWA86OfK8nIgpSPmAazvYQ6ig6Gfu3rkVvLxlOnYqIR9vLk0pL4+GnPvWZ66+7gQhRpJIkamq4tbfEtBb+GMYqKkuPFDPzfKbnFiVW6RMzt1/z+PlMqi5KhusWiX1WyhiIqOn2JSJhud5mLyCM6dasEPHu3Y4f7+0+amolSac/RFdqq6nuCQgPT5hCMYqjGs6HTJBsAZSK5uYWTj31/SWVejBIgfaYG41yW3VLKmojy5IBmARlsznBnhnNrHLM/OTxjy4UzzPiQEetRsIRY4WnfDWa5NHAMPvsegI7CWOWYyyrpykHXEInwkiI7UN6XDDpQeSI/FUxRgg9FrSrTEeaDu789d0f+fAniEgpVRYyVQp1lbylUU5ZdruJaBATs5R+5t4FPT+iOEp+sf3vtr1wU8yDTnmsJZE6RkfI3HCVCURQArptbCNeTZ3AyPdkIcXYwcYh28ena7pxNg003FBPDJI6OuqVfleBXLlu+Kg/PZphLXYwTAdf/vuvX3zRpVQJuFDdWd0IiI3ypWUDjlhK8Fk0Pbc3S3j48J5rbnryf1VSsGK2dpWw37GPYP6YLig0SQOyABrqebFpBNDT+IxaXksQOUOLIPsYeuKmFtAFT8ij3CPSq77adFuHCL3v9A89+uhWpVSSJI1na8pblo60UrJ0yKXcMzOeX8gXRur5xSeuevQjmZ4HuCm77eRCaLKkAtk11h2vDJiAETBRJjKcchUpxXMNZwY9OfexvRJEuur50reKPfvVFzZMMpRVLx/1+PbH3/2u9y0uLpZ6iNWDaRmN8sqgaxJN0wmnMZSCYhSantsrQvLjxz62c+5+xbFYZUv9DgTGpfrhO3qpN91EL3XK3ToxNMVntUqQ967rM2ScNTJOLAkLllMo5RC8b4x94Fb+aJgOf3DVVRdc8HlmHgzTZgGNshGRiKYiZwitGKgSdo5iPDdb5Png17u+e/fuSyJOmzYgvSS1fudgTNPmiY15ONM88QrwSzhY/XRk7OZF+GDAuCcEbPjVV2COnk3s1EcBSKLBuZ8476ab/nmQplEUlR8q8qKUTSwKiZmHKZW5/UzL3kW1c/Hun2//SwUFA50Q/wrGhOOAfdvoPdOM3u/q8fUk2FbHOEfN2v7QDU9CAw61ABAhx9XCOA/CKyvQ/jCKotmZuXef+v4XXnhhempYsidFaDTKASqElqRQXJWG7pmXRZq/ZvvHZvNny2R+bc+6fUpJZGxTn646rPg2X6O31tVrpR6RDK+ORyd2tQaHrensaF11RUH6yt3cNJZTXSgB0FuaJh2d9WiGCmLjW74dXJuDdDC45ZY7PnrOJ5VScRyXb8pGo6LQDFo2UCXGs1jIzCi6aceXtrxwXayGdkFGU1RqtiFqV2Fb/GLlSZtSXfGduOLyAoQ6uQRYSSX0sDCsEwrwilAbsuveIlSn2aUFQPmWVcsGsIXEXaUttP1bUSd4gqdy3TO7Rj+saNvQV7RS3sPB4Itf+PLll/1gyfRUeddayyjLlw3VMK0Uj/fMxQ/suu7GJ76gOKaGRFJRwMROc4j9LNKWzLjUdgmpHjU9nNF3IkvDWhNMfki3VYbOl7L4DrTgQdkil+Fv9iMy/mXXFqqILw5ui8TrP/lbR/nKyYGiKN773g9u27ZtMByU6ZBCFwe8jKNIAMzO82N7nrx6y0dHegaGlIUYumgGYthaQnFDkbaark4b+UOgFqWEQyl3TZfwZHTbqpSqLyJnCilLGmZZHNane0XzkaXdjuKNGWAlRJpUsofVYEhVdxn7QTy/NR5RHG3ZuuW0d5+hFJedfRlYMlBQIMGOF7KfbDl35+xdCpERZ8P8evEhQJ5eBbbWm9NwWNqbFHGBnS6WgEphJ6i5LUYSVSDUH0+rOJ7uL4Oxm0b2nrtBXoipKyN2KwKEI3dTQz1knbocT8ttiZS6+957Dth//996wymLo5HkePJ61vNqIYuv3vLNG5/+TKRSeJon1ETdPlSBYGI6fq+obaojEHhJxO69N/neXr+6ZnE0okuhmhI2uRxW0blZEOnkIP1ut/gPgpZdQG1/aWttBsgrsHPCnh4grWwIXD6EGFFT+rGPfeq22+6cnh6WGumKo/t333Xt9k+WGt8mpd+QQ/Yyp6wUi7jFfl3icA0fiKA6jNpGed05bowbPGW3bgGjMW1kC9RZd8K2eUDwOJYeFBOWd9xDhe4DrexqaKvy3BRd6QLaNj+is2iiKH7hhRdPP+2s2dlZANC8e27msoc+Ppc/ozghVzyv7choPLiEojWL8ibBeKayWoLu51yKeOPF2Jk8m49X7l1Y+XpvNAVScTQ1OeZZlpDYtaM9Zlb89Dx4A2h0eqS2DAqfDj7GAQXt2+Io3rLlMZHit3/rdx77SXLhbZ/756e/EamEPBWzoTQlqFthCwfQDOOp8JpQ8UUsMg7vrFB3+9uCRdsqjpbsC9yJuq6eJ5hg54zxPsO4j/RPZHUISqdWyl49IKXULbfcfuyG4x7+9c6v/OoMqBzkKB4352kQSYDbNNpy+0WczQ9TWc0ECZuuU74a68pqAN2wQozDrjX2CBE7ylueGqz0szvFl/QlR10tzC0ag75KINMgHl86eLWxCJplIYoiP3jtIcjjx3Y+FLEy8Sl4uVQS7IkhZSMMmH2Keg0lkYtwtRPsyig0DlGngF3C6H0QIW4meDx+bQxEIH1txRq9o99eS3rvz/yZuORCcZZ2aLm0s5QXuZBEHFcfhvS07hQp/U9MppowLvNPYh879gZFhwbUOvNeCMi0GX0DyJ0onLoedaDE1Cvf1XRW9qKjjYfcNbxOjkFcErzrW0kYj/Xj+ELCrCJWUiFo1Je0FwlLL/huxlMgH0gleeEisRZWNbtuBN6tNCBbctCzBCN7B/g9amoRNozNcqAJ6INJkp6C1UlypV1fbPKMaW1S65LUvjuRULWnT15DuoMWAATJQsxcA24KfEsYzvRMgF/ghsfa59qa+hPR4kmFkq8VjiPcKD3giy1U4GQUEE46uY6Vf/VZStThkA5dv8rx/2VCA+2LHcUn8tycB0038m6/QnNAGnW1vi3HYVFv6gowS8cvx3jT3WvVe9/QFs74NS9lnIMVYiA7lekyruAadlCEboUngMkEGKQzzG6apcx3dA5/mQDv9wwLdyJdMyogT89T91phch3IlwEca0UncWcwJukN6YRk8J/ZttYb+QsAJMQ2mOBYIR/yLP093MMC3X3t6skHFDMaWBUI55PtcA4YQzMw+4shUExcVdp3L+aIagqc9l7+4oA2AQVLUy4sO1EvAvSl4brnsQSXY539BBCGYEGGdm9Pb2Cjujq0fsSFbJtGyyaQV3tFEjRNjd6Q6RigyYpTh/wAw0R6CzpqTWn0HKLNFzUynwJXarm7EZ1wxCc9Z6MPQm4tGADfIkb1QOILSECBZCKcbBvM4l+f12k0cTJ3AvzqLVXhifFdndCRxQRHPTwkqRtwu4pYvuUsxmOC/C1r3UIo8UObVYrXbcrVa+zFrNCVvgNeDDKFyATHR6Oe6jwynMyAdCENc2E1QZXtPXo1iI0yJPHRdeF6a+QUChERgaXrCHsDYnTx905ZY8MIsO7J4zc1/YaMhK+lkg4j02qHvh4eTG0R60oSCZ/clsytBLpyGhkEuOkp+5GbdoqNIfCbZTQb08qn+cOglu4kZtGin34r9uoSl20jXCcuEIwWHJTKI+ZPti5t77kh4hWadbzTihEjFpzn9ZXa/jMCEYSDGdgXQsBhAVHLs4f0x+4giG1qpdvIAE3td5vsF0IAe4DRVk9MFEV81kBa8Fz82ltRQG3DdtuN+/eE1fCgMX63s8xztbijfY5axHuIxyu0BwVCbqF59ybdgL5iePfKv9WLRoy4KJTLIgG4PfgpIDhkr3svgt10VWh8tOrI9yGGjZn2pNVNDB1sL3Y7e1MLdqOvkk5cMxHavQBMVLZzTXHQSuk1jz4AEZ6btERrpHWXwlEvTFUJCYfpVTNZuCoUHVdcYNeqBZJvpYZ1M82ejWvCmRDqLvpOfXqlsuOtemu3L6TPQYcj025DUfYDWNBJ21C3fAHVUACw6qnFRdaM9YdxMTas4Eo6J063dQZ5cfJwPY6MiaTFY+ERBHktRNU3jLVuCVnFxAE0vq6yEg/3rw9MdJlEvrgbHacONhwP9xCoYjmImGCh67lYGDJ6sMLwspSGguLgAmZW300biK0A1sNRA7oIo4y5wwrBR8cS+FRM+kBvcc4CriLaWiLODwwR9aGDNuPT0GxAXy2NmD0TyFSfMy5b9QcMhkfSY73h22fNqQ07ey8dxN/Eq0HSMO8brZK+UWj9bPE2Qeg+rIC8hH5/gfUYNR8bqjT4T+IzvO6uHVP13N+SzXww+IUZvP99CcLi+6TSjDG/QpNa7dbgiBmDhwfQWdsu0C/+ZF7vgI/VF2jkhCWY7epa6nHQq4RAXXGPGzjbQQLgrbcp0CRCzZO/+oyESKgerp5amQxsD+z9fig+1O9bJvvSaJxIcAjj7go+w8GKe6svhbo94D3NKJxriqdFnu0GdxkY4+a1R7vPiUrIRyESI6fSxzmUECrvDVD9JjFUdddHb2Iim2HhxyP7prwUdegsKHhbFrZt1pruxjUE32sh3K66zajZFX+TpG+lN+4yyiksMm6gSFe6tkoI3aDZcTBDdtv7HunzPfwxersDox5jFjgG3AXlbWDjS+qhQ2OgMJloolp6HwlyLOIxTuYHHfDYk3Gyag/dFn+BWDxgWmDnOBDYlzZ+57CxPS1uqing1hDBlA3sShYb1FfQOK6MmFX3vgyV4TwDRuTXG3qAglIe1i4nwmR2GtShEsDfCrspiHX7F3QBeeqdEkuZJHyXaNEIp67OI4Ph6qhbTlZbvmfBN77QvpoJQf9RjaZKJQT9d9igIr3kI/Hm/TopTox3TayZEMOhhVEX2n1nV5nMu1ZgtrALWaY6uS11xE8ejIykzVdayRj4lzhM0+2S7mDgvoH6I7gd1QC0hCmDt9+4JGPq4J0OUCGTYFxNlyWeRsKgtWZw5z+g69EqAjd/skfZIOMhcCC1nzf6dhIEDZW6ya/D+zBWts+HL1qQlqnk1N3EsOr4xOif1lzwfwNqhlUq+dyr6wAAAABJRU5ErkJggg=="
              alt="Vishly"
              className="h-10 w-10 shrink-0 rounded-xl object-cover"
            />
            <div>
              <h1 className="text-lg leading-tight font-extrabold tracking-tight">
                Vishly<span className="text-violet-300"> AI</span>
              </h1>
              <p className="hidden font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-white/45 uppercase min-[420px]:block">
                Learn anything · Explained simply
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live · Free
            </span>
            <button
              onClick={() => setChat([])}
              className="shrink-0 rounded-full bg-white px-4 py-2.5 text-sm font-bold whitespace-nowrap text-black transition hover:bg-violet-200 sm:px-5"
            >
              + New chat
            </button>
          </div>
        </div>
      </header>

      <section
        ref={chatBoxRef}
        className="relative z-10 flex-1 overflow-y-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6"
      >
        <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col py-6">
          {chat.length === 0 ? (
            <div className="my-auto text-center">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/10 px-4 py-2 text-center text-xs font-semibold text-violet-100 sm:px-5 sm:text-sm">
                ✦ No signup · Completely free · ₹0 Forever
              </span>
              <h2 className="mt-7 text-[40px] leading-[1.12] font-extrabold tracking-tight sm:text-[64px] sm:leading-[1.08]">
                Stop memorizing.{" "}
                <span className="font-[family-name:var(--font-serif)] font-normal italic">
                  Start{" "}
                  <span className="bg-gradient-to-r from-violet-200 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
                    understanding.
                  </span>
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/60">
                Code, concepts, exams or applications — every answer in simple,
                clear English.
              </p>

              <div className="mx-auto mt-9 w-full max-w-[880px] rounded-[1.6rem] border border-white/10 bg-[#100A24]/80 p-5 text-left shadow-2xl shadow-black/50 backdrop-blur">
                <input
                  ref={inputRef}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && askVishly()}
                  placeholder={examples[exampleNo]}
                  className="w-full bg-transparent px-2 py-3 text-[17px] outline-none placeholder:text-white/40"
                />
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4 sm:flex-nowrap">
                  {modes.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setMode(item)}
                      className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition ${
                        mode.id === item.id
                          ? "bg-white text-black"
                          : "border border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/10"
                      }`}
                    >
                      {item.id === "simple"
                        ? "◐ "
                        : item.id === "code"
                          ? "</> "
                          : item.id === "exam"
                            ? "🎓 "
                            : "✎ "}
                      {item.name}
                    </button>
                  ))}
                  <div className="ml-auto flex shrink-0 items-center gap-2 max-sm:mt-1 max-sm:w-full max-sm:justify-end">
                    <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                      {languages.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setLanguage(item)}
                          className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition ${
                            language.id === item.id
                              ? "bg-violet-500 text-white"
                              : "text-white/60 hover:text-white"
                          }`}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => askVishly()}
                      disabled={loading}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 to-violet-500 text-xl font-bold text-black transition hover:scale-105 disabled:opacity-50"
                    >
                      ↑
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {readyQuestions.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => askVishly(item.question)}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white"
                  >
                    {item.title}
                  </button>
                ))}
              </div>

              <div className="mx-auto mt-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 font-mono text-[10px] tracking-widest text-white/55 uppercase sm:gap-5 sm:px-7 sm:text-xs">
                <span>
                  <b className="text-white">4</b> Smart modes
                </span>
                <span className="text-white/25">·</span>
                <span>
                  <b className="text-white">3</b> Answer styles
                </span>
                <span className="text-white/25">·</span>
                <span>
                  <b className="text-violet-300">₹0</b> Free forever
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-auto space-y-5">
              {chat.map((message, index) =>
                message.role === "user" ? (
                  <div key={index} className="flex justify-end">
                    <div className="max-w-[85%] rounded-3xl rounded-br-lg bg-white px-5 py-3.5 font-medium text-black">
                      {message.text}
                    </div>
                  </div>
                ) : (
                  <div
                    key={index}
                    className="rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur"
                  >
                    <ReactMarkDown
                      components={{
                        p: ({ children }) => (
                          <p className="mb-3 leading-relaxed text-white/90">
                            {children}
                          </p>
                        ),
                        h2: ({ children }) => (
                          <h2 className="mt-5 mb-2 text-xl font-bold">
                            {children}
                          </h2>
                        ),
                        ul: ({ children }) => (
                          <ul className="mb-3 list-disc space-y-1 pl-6 text-white/90">
                            {children}
                          </ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="mb-3 list-decimal space-y-1 pl-6 text-white/90">
                            {children}
                          </ol>
                        ),
                        table: ({ children }) => (
                          <div className="my-3 overflow-x-auto">
                            <table className="w-full border-collapse text-sm">
                              {children}
                            </table>
                          </div>
                        ),
                        th: ({ children }) => (
                          <th className="border border-white/15 bg-white/10 px-3 py-2 text-left">
                            {children}
                          </th>
                        ),
                        td: ({ children }) => (
                          <td className="border border-white/15 px-3 py-2">
                            {children}
                          </td>
                        ),
                        pre: ({ children }) => (
                          <pre className="my-3 overflow-x-auto rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-white">
                            {children}
                          </pre>
                        ),
                        code: ({ children }) => (
                          <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {message.text}
                    </ReactMarkDown>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        onClick={() =>
                          askVishly(
                            `Explain this in even simpler words with a daily-life example:\n\n${message.text}`,
                            "Make it simpler",
                          )
                        }
                        className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-black"
                      >
                        Make it simpler
                      </button>
                      <button
                        onClick={() =>
                          askVishly(
                            `Give this in short, only the key points:\n\n${message.text}`,
                            "Make it shorter",
                          )
                        }
                        className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-black"
                      >
                        Make it shorter
                      </button>
                      <button
                        onClick={() =>
                          askVishly(
                            `Give one practice question based on this topic, without the solution:\n\n${message.text}`,
                            "Practice question",
                          )
                        }
                        className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-black"
                      >
                        Practice question
                      </button>
                      <button
                        onClick={() => copyAnswer(message.text, index)}
                        className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold transition hover:bg-white hover:text-black"
                      >
                        {copied === index ? "Copied ✓" : "Copy answer"}
                      </button>
                    </div>
                  </div>
                ),
              )}
              {loading && (
                <div className="flex items-center gap-3 rounded-[1.8rem] border border-white/10 bg-white/[0.045] px-6 py-5 text-white/70">
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-violet-300" />
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-violet-300 [animation-delay:150ms]" />
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-violet-300 [animation-delay:300ms]" />
                  Vishly is thinking...
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {chat.length > 0 && (
        <footer className="relative z-10 px-4 pt-4 pb-6 sm:px-6">
          <div className="mx-auto w-full max-w-3xl rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-3 backdrop-blur">
            <div className="flex items-center gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && askVishly()}
                placeholder={examples[exampleNo]}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-white/40"
              />
              <button
                onClick={() => askVishly()}
                disabled={loading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 to-violet-500 text-xl font-bold text-black transition hover:scale-105 disabled:opacity-50"
              >
                ↑
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 px-1 pt-2">
              {modes.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMode(item)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${mode.id === item.id ? "bg-white text-black" : "border border-white/10 text-white/70 hover:bg-white/10"}`}
                >
                  {item.name}
                </button>
              ))}
              <div className="ml-auto flex rounded-full border border-white/10 p-1">
                {languages.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setLanguage(item)}
                    className={`rounded-full px-3 py-1 text-sm font-semibold transition ${language.id === item.id ? "bg-violet-500 text-white" : "text-white/60"}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-white/35">
            © 2026 Vishly · Built by Vishesh Srivastava
          </p>
        </footer>
      )}
    </main>
  );
}
