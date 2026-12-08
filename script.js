// ============================================
// DCIT 207 Interim Assessment Quiz – script.js
// ============================================

const questions = [
  // ===== WEEK 1 =====
  {
    id: 1,
    session: 1,
    question: "Computer architecture refers to attributes that are:",
    options: {
      A: "Invisible to the programmer",
      B: "Visible to the programmer and affect logical execution",
      C: "Related only to the physical packaging of chips",
      D: "Concerned only with power consumption"
    },
    answer: "B",
    explanation: "Architecture is what the programmer sees (instruction set, data types, I/O mechanisms). Organisation is how it is implemented."
  },
  {
    id: 2,
    session: 1,
    question: "The memory technology used (DRAM vs SRAM) is classified as:",
    options: {
      A: "Architectural attribute",
      B: "Organisational attribute",
      C: "Both",
      D: "Neither"
    },
    answer: "B",
    explanation: "Memory technology affects cost, density and speed but does not change the logical view seen by software."
  },
  {
    id: 3,
    session: 1,
    question: "The instruction set is:",
    options: {
      A: "An organisational attribute",
      B: "An architectural attribute",
      C: "Relevant only to the control unit",
      D: "Relevant only to the ALU"
    },
    answer: "B",
    explanation: "The instruction set is visible to the programmer and defines what the machine can do."
  },
  {
    id: 4,
    session: 1,
    question: "The stored-program concept means:",
    options: {
      A: "Programs are wired into the hardware",
      B: "Programs and data share the same memory",
      C: "Only data is stored in memory",
      D: "Instructions cannot be modified"
    },
    answer: "B",
    explanation: "Both instructions and data live in the same read-write memory (von Neumann architecture)."
  },
  {
    id: 5,
    session: 1,
    question: "In the IAS machine, each 40-bit word can hold:",
    options: {
      A: "One 40-bit instruction",
      B: "Two 20-bit instructions",
      C: "Four 10-bit instructions",
      D: "One number and one instruction"
    },
    answer: "B",
    explanation: "IAS packed two 20-bit instructions into each 40-bit word."
  },
  {
    id: 6,
    session: 1,
    question: "The IAS register that holds the address of the next instruction pair is the:",
    options: {
      A: "MBR",
      B: "MAR",
      C: "PC",
      D: "IR"
    },
    answer: "C",
    explanation: "The Program Counter (PC) points to the next instruction to be fetched."
  },
  {
    id: 7,
    session: 1,
    question: "The IAS register that temporarily holds a word being transferred to/from memory is the:",
    options: {
      A: "MAR",
      B: "MBR",
      C: "AC",
      D: "IBR"
    },
    answer: "B",
    explanation: "MBR (Memory Buffer Register) holds data moving between CPU and memory."
  },
  {
    id: 8,
    session: 1,
    question: "Moore’s Law originally stated that the number of transistors on a chip doubles approximately every:",
    options: {
      A: "6 months",
      B: "18–24 months",
      C: "5 years",
      D: "10 years"
    },
    answer: "B",
    explanation: "Gordon Moore observed roughly a 2-year doubling period."
  },
  {
    id: 9,
    session: 1,
    question: "The first commercial microprocessor was the:",
    options: {
      A: "Intel 8086",
      B: "Intel 4004 (1971)",
      C: "IBM System/360",
      D: "DEC PDP-8"
    },
    answer: "B",
    explanation: "The Intel 4004 (1971) was the first microprocessor."
  },
  {
    id: 10,
    session: 1,
    question: "An embedded system is best described as:",
    options: {
      A: "A general-purpose desktop computer",
      B: "A computer built into a larger product for a dedicated function",
      C: "A multicore server",
      D: "A pure software application"
    },
    answer: "B",
    explanation: "Embedded systems are computers designed for a specific task inside another device."
  },
  {
    id: 11,
    session: 1,
    question: "CPU time is given by the formula:",
    options: {
      A: "T = Ic × CPI × τ",
      B: "T = Ic / (CPI × f)",
      C: "T = f / (Ic × CPI)",
      D: "T = CPI × f / Ic"
    },
    answer: "A",
    explanation: "Classic performance equation: Instruction count × CPI × clock cycle time."
  },
  {
    id: 13,
    session: 1,
    question: "Using the same data (Ic = 4×10⁹), Machine B runs at 3.0 GHz with CPI = 2.1. CPU time on B is:",
    options: {
      A: "2.80 s",
      B: "2.10 s",
      C: "1.40 s",
      D: "3.50 s"
    },
    answer: "A",
    explanation: "(4e9 × 2.1) / 3e9 = 8.4e9 / 3e9 = 2.80 s."
  },
  {
    id: 14,
    session: 1,
    question: "Which machine is faster (A: 2.56 s, B: 2.80 s) and by what approximate factor?",
    options: {
      A: "B is faster by 1.09×",
      B: "A is faster by 1.09×",
      C: "They are equal",
      D: "B is faster by 1.5×"
    },
    answer: "B",
    explanation: "Speedup = 2.80 / 2.56 ≈ 1.09. Machine A is faster."
  },
  {
    id: 15,
    session: 1,
    question: "MIPS rate is calculated as:",
    options: {
      A: "Ic / (T × 10⁶)",
      B: "f / (CPI × 10⁶)",
      C: "Both A and B",
      D: "Neither"
    },
    answer: "C",
    explanation: "Both formulas are equivalent and widely used."
  },
  {
    id: 16,
    session: 1,
    question: "A processor has f = 2 GHz and CPI = 2. Its MIPS rating is:",
    options: {
      A: "500",
      B: "1000",
      C: "2000",
      D: "4000"
    },
    answer: "B",
    explanation: "MIPS = f / (CPI × 10⁶) = 2e9 / (2 × 1e6) = 1000."
  },
  {
    id: 17,
    session: 1,
    question: "Why can MIPS be a misleading comparison metric between two different ISAs?",
    options: {
      A: "It ignores how much work each instruction performs",
      B: "It always favours CISC machines",
      C: "It does not consider clock rate",
      D: "It only works for floating-point programs"
    },
    answer: "A",
    explanation: "Different ISAs do different amounts of work per instruction, so raw MIPS is not comparable."
  },
  {
    id: 19,
    session: 1,
    question: "After redesign, branch CPI becomes 2 and clock period increases by 5 %. Relative CPU time (new/old) is approximately:",
    options: {
      A: "0.93",
      B: "1.05",
      C: "1.15",
      D: "0.85"
    },
    answer: "A",
    explanation: "New CPI = 1.55. Relative time = (1.55 × 1.05) / 1.75 ≈ 0.93."
  },
  {
    id: 20,
    session: 1,
    question: "The processor–memory performance gap means:",
    options: {
      A: "Processors have become faster much more quickly than memory",
      B: "Memory is now faster than processors",
      C: "There is no gap",
      D: "Only I/O is affected"
    },
    answer: "A",
    explanation: "CPU speed improved far faster than DRAM latency, creating the memory wall."
  },
  // {
  //   id: 21,
  //   session: 1,
  //   question: "A program has Ic = 4 × 10⁹ instructions. Machine A runs at 2.5 GHz with CPI = 1.6. What is the CPU time on Machine A?",
  //   options: {
  //     A: "1.28 s",
  //     B: "2.56 s",
  //     C: "3.20 s",
  //     D: "6.40 s"
  //   },
  //   answer: "B",
  //   explanation: "CPU Time = (Ic × CPI) / f = (4e9 × 1.6) / 2.5e9 = 6.4e9 / 2.5e9 = 2.56 s."
  // },
  // {
  //   id: 22,
  //   session: 1,
  //   question: "Instruction mix: ALU 45% (CPI 1), Loads 25% (CPI 2), Stores 10% (CPI 2), Branches 20% (CPI 3). Average CPI is:",
  //   options: {
  //     A: "1.55",
  //     B: "1.75",
  //     C: "2.00",
  //     D: "2.25"
  //   },
  //   answer: "B",
  //   explanation: "CPI = 0.45×1 + 0.25×2 + 0.10×2 + 0.20×3 = 0.45 + 0.50 + 0.20 + 0.60 = 1.75."
  // },

  // ===== WEEK 2 =====
  {
    id: 21,
    session: 2,
    question: "The four basic functions of a computer are:",
    options: {
      A: "Process, store, move, control",
      B: "Fetch, decode, execute, write-back",
      C: "Input, output, arithmetic, logic",
      D: "Compile, assemble, link, load"
    },
    answer: "A",
    explanation: "Every computer processes data, stores it, moves it, and controls the other three functions."
  },
  {
    id: 22,
    session: 2,
    question: "The top-level structural components are:",
    options: {
      A: "CPU, main memory, I/O, system interconnection",
      B: "ALU, control unit, registers, cache",
      C: "Gates, flip-flops, registers, buses",
      D: "OS, compiler, assembler, linker"
    },
    answer: "A",
    explanation: "These four blocks form the classic von Neumann structure."
  },
  {
    id: 23,
    session: 2,
    question: "Inside the CPU the main components are:",
    options: {
      A: "Control unit, ALU, registers, CPU interconnection",
      B: "MAR, MBR, PC, IR only",
      C: "Cache levels L1–L3",
      D: "PCIe controllers"
    },
    answer: "A",
    explanation: "The CPU itself contains the control unit, ALU, registers and the internal buses that connect them."
  },
  {
    id: 24,
    session: 2,
    question: "A core is:",
    options: {
      A: "An entire chip",
      B: "One complete processing unit (control + ALU + registers) on a chip",
      C: "Only the cache",
      D: "Only the ALU"
    },
    answer: "B",
    explanation: "A modern multicore chip contains multiple independent cores."
  },
  {
    id: 25,
    session: 2,
    question: "ENIAC (1946) was programmed by:",
    options: {
      A: "Loading a binary program into memory",
      B: "Setting switches and plugging cables",
      C: "Writing high-level language",
      D: "Using punch cards only"
    },
    answer: "B",
    explanation: "ENIAC was hard-wired; changing the program required rewiring."
  },
  {
    id: 26,
    session: 2,
    question: "The IBM System/360 (1964) was important because:",
    options: {
      A: "It introduced the first microprocessor",
      B: "It was a family of machines with the same architecture but different organisations",
      C: "It was the first vacuum-tube computer",
      D: "It used only 4-bit words"
    },
    answer: "B",
    explanation: "One architecture, many different price/performance organisations."
  },
  {
    id: 27,
    session: 2,
    question: "The DEC PDP-8 is famous as:",
    options: {
      A: "The first popular minicomputer",
      B: "The first supercomputer",
      C: "The first multicore processor",
      D: "The first ARM design"
    },
    answer: "A",
    explanation: "PDP-8 popularised the minicomputer concept."
  },
  {
    id: 28,
    session: 2,
    question: "ARM Cortex-M processors are primarily used for:",
    options: {
      A: "High-performance laptops",
      B: "Real-time safety-critical systems",
      C: "Very low-power microcontrollers and IoT devices",
      D: "Graphics rendering"
    },
    answer: "C",
    explanation: "Cortex-M is the microcontroller family optimised for low power and cost."
  },
  {
    id: 29,
    session: 2,
    question: "Clock cycle time τ = 1/f. For a 2.5 GHz processor, τ is:",
    options: {
      A: "0.4 ns",
      B: "2.5 ns",
      C: "4 ns",
      D: "0.25 ns"
    },
    answer: "A",
    explanation: "1 / 2.5×10⁹ = 0.4 × 10⁻⁹ s = 0.4 ns."
  },
  {
    id: 30,
    session: 2,
    question: "If a program spends 80 % of its time in a square-root routine, the maximum theoretical speedup by improving only that routine is limited by:",
    options: {
      A: "Amdahl’s law (the remaining 20 %)",
      B: "Moore’s law",
      C: "The clock rate alone",
      D: "The number of cores"
    },
    answer: "A",
    explanation: "Amdahl’s law shows that the non-accelerated portion limits overall speedup."
  },
  {
    id: 31,
    session: 2,
    question: "A 400 MHz processor has CPI = 2.24. Approximate MIPS is:",
    options: {
      A: "178",
      B: "400",
      C: "896",
      D: "100"
    },
    answer: "A",
    explanation: "MIPS = 400 / 2.24 ≈ 178.6."
  },
  {
    id: 32,
    session: 2,
    question: "Processor A (2 GHz, CPI 2) vs Processor B (3 GHz, CPI 4) running the same 10⁹-instruction program. Which is faster?",
    options: {
      A: "B",
      B: "A",
      C: "Equal",
      D: "Cannot tell"
    },
    answer: "B",
    explanation: "A finishes in 1.0 s, B in ≈1.33 s. Higher clock rate does not always win."
  },
  {
    id: 33,
    session: 2,
    question: "The IBR in the IAS machine holds:",
    options: {
      A: "The left-hand instruction",
      B: "The right-hand instruction of a word",
      C: "The memory address",
      D: "The accumulator value"
    },
    answer: "B",
    explanation: "Instruction Buffer Register temporarily stores the second instruction of a pair."
  },
  {
    id: 34,
    session: 2,
    question: "Which of the following is an organisational attribute?",
    options: {
      A: "Number of bits used for integers",
      B: "Control signals inside the CPU",
      C: "Instruction set opcodes",
      D: "Addressing modes visible to the programmer"
    },
    answer: "B",
    explanation: "Internal control signals are hidden from the programmer."
  },
  {
    id: 35,
    session: 2,
    question: "The von Neumann bottleneck refers to:",
    options: {
      A: "Limited number of registers",
      B: "Shared bus/memory for instructions and data",
      C: "Slow floating-point unit",
      D: "Lack of pipelining"
    },
    answer: "B",
    explanation: "Instructions and data compete for the same memory path."
  },
  {
    id: 36,
    session: 2,
    question: "In modern terms, an “8-core processor” means:",
    options: {
      A: "Eight separate chips",
      B: "One chip containing eight complete processing units",
      C: "Eight levels of cache",
      D: "Eight I/O ports"
    },
    answer: "B",
    explanation: "A single silicon die contains eight independent cores."
  },
  {
    id: 37,
    session: 2,
    question: "Why did clock frequencies largely stop rising after ~2004?",
    options: {
      A: "Power/heat dissipation limits and the memory wall",
      B: "Moore’s Law stopped",
      C: "Software no longer needed speed",
      D: "Transistors became larger"
    },
    answer: "A",
    explanation: "Power density and the inability of memory to keep up forced a shift to multicore."
  },
  {
    id: 38,
    session: 2,
    question: "Performance balance means:",
    options: {
      A: "Matching processor speed with memory and I/O speed",
      B: "Equal number of cores and threads",
      C: "Equal integer and floating-point performance",
      D: "Equal cache sizes"
    },
    answer: "A",
    explanation: "A fast CPU is wasted if memory or I/O cannot feed it."
  },
  {
    id: 39,
    session: 2,
    question: "The Little Man Computer (LMC) models which fundamental idea?",
    options: {
      A: "Harvard architecture",
      B: "Stored-program (von Neumann) concept",
      C: "Superscalar execution",
      D: "Quantum computing"
    },
    answer: "B",
    explanation: "LMC is a simplified teaching model of a stored-program computer."
  },
  {
    id: 40,
    session: 2,
    question: "Which statement is correct?",
    options: {
      A: "Architecture is “how it is built”; organisation is “what the programmer sees”",
      B: "Architecture is “what the programmer sees”; organisation is “how it is built”",
      C: "They are identical concepts",
      D: "Neither is visible to software"
    },
    answer: "B",
    explanation: "This is the classic definition used throughout the course."
  },
  // {
  //   id: 23,
  //   session: 3,
  //   question: "Convert 41₁₀ to binary:",
  //   options: {
  //     A: "101001₂",
  //     B: "101010₂",
  //     C: "110001₂",
  //     D: "100101₂"
  //   },
  //   answer: "A",
  //   explanation: "41 ÷ 2 repeatedly: remainders 1,0,0,1,0,1 → read bottom-to-top → 101001₂."
  // },
  // {
  //   id: 24,
  //   session: 3,
  //   question: "Range of an 8-bit two’s-complement number is:",
  //   options: {
  //     A: "–128 to +127",
  //     B: "–127 to +128",
  //     C: "0 to 255",
  //     D: "–255 to +255"
  //   },
  //   answer: "A",
  //   explanation: "Two’s complement range is –2ⁿ⁻¹ to 2ⁿ⁻¹ – 1. For n=8: –128 to +127."
  // },
  // {
  //   id: 25,
  //   session: 3,
  //   question: "IEEE 754 single-precision format has:",
  //   options: {
  //     A: "1 sign + 8 exponent + 23 fraction",
  //     B: "1 sign + 11 exponent + 52 fraction",
  //     C: "1 sign + 7 exponent + 24 fraction",
  //     D: "1 sign + 10 exponent + 21 fraction"
  //   },
  //   answer: "A",
  //   explanation: "Single precision is 32 bits: 1 + 8 + 23. Double is 1 + 11 + 52."
  // },
  {
    id: 42,
    session: 3,
    question: "Convert 0.8125₁₀ to binary:",
    options: {
      A: "0.1101₂",
      B: "0.1011₂",
      C: "0.1110₂",
      D: "0.1001₂"
    },
    answer: "A",
    explanation: "0.8125×2=1.625 →1; 0.625×2=1.25 →1; 0.25×2=0.5 →0; 0.5×2=1.0 →1 → 0.1101₂."
  },
  {
    id: 43,
    session: 3,
    question: "Convert 110111100001₂ to hexadecimal:",
    options: {
      A: "0xDE1",
      B: "0xD71",
      C: "0xEF1",
      D: "0xCE1"
    },
    answer: "A",
    explanation: "Group by 4: 1101 1110 0001 → D E 1."
  },
  {
    id: 44,
    session: 3,
    question: "One hexadecimal digit represents exactly:",
    options: {
      A: "2 bits",
      B: "3 bits",
      C: "4 bits",
      D: "8 bits"
    },
    answer: "C",
    explanation: "2⁴ = 16, so each hex digit maps to exactly four bits."
  },
  {
    id: 46,
    session: 3,
    question: "To negate a number in two’s complement:",
    options: {
      A: "Invert all bits only",
      B: "Invert all bits and add 1",
      C: "Add 1 then invert",
      D: "Change the sign bit only"
    },
    answer: "B",
    explanation: "The standard two’s-complement negation algorithm."
  },
  {
    id: 47,
    session: 3,
    question: "8-bit two’s complement of –18 is:",
    options: {
      A: "11101110",
      B: "11101101",
      C: "10010010",
      D: "11110010"
    },
    answer: "A",
    explanation: "+18 = 00010010 → invert → 11101101 → +1 → 11101110."
  },
  {
    id: 48,
    session: 3,
    question: "What decimal value is the 8-bit two’s-complement number 10011000?",
    options: {
      A: "–104",
      B: "–24",
      C: "152",
      D: "–152"
    },
    answer: "A",
    explanation: "–128 + 16 + 8 = –104."
  },
  {
    id: 49,
    session: 3,
    question: "Sign-extension of the 8-bit value 11101110 to 16 bits yields:",
    options: {
      A: "00000000 11101110",
      B: "11111111 11101110",
      C: "10000000 11101110",
      D: "01111111 11101110"
    },
    answer: "B",
    explanation: "Negative numbers are sign-extended by filling with 1s."
  },
  {
    id: 50,
    session: 3,
    question: "Overflow in two’s-complement addition occurs when:",
    options: {
      A: "There is a carry out of the MSB",
      B: "Two same-sign numbers produce a result of opposite sign",
      C: "Two different-sign numbers are added",
      D: "The result is zero"
    },
    answer: "B",
    explanation: "Classic overflow rule for two’s complement."
  },
  {
    id: 51,
    session: 3,
    question: "In 4-bit two’s complement, 0101 + 0100 produces:",
    options: {
      A: "1001 (overflow)",
      B: "1001 (correct)",
      C: "0001",
      D: "1101"
    },
    answer: "A",
    explanation: "5 + 4 = 9, which is outside the 4-bit range (–8…+7) → overflow."
  },
  {
    id: 52,
    session: 3,
    question: "Subtraction A – B is performed as:",
    options: {
      A: "A + B",
      B: "A + (–B) using two’s complement",
      C: "A XOR B",
      D: "A AND B"
    },
    answer: "B",
    explanation: "Hardware re-uses the adder by first negating B."
  },
  {
    id: 53,
    session: 3,
    question: "Booth’s algorithm examines pairs of multiplier bits (Q₀ Q₋₁). The action for “10” is:",
    options: {
      A: "A ← A + M",
      B: "A ← A – M",
      C: "Do nothing",
      D: "Shift only"
    },
    answer: "B",
    explanation: "“10” marks the start of a run of 1s → subtract the multiplicand."
  },
  {
    id: 54,
    session: 3,
    question: "In Booth’s algorithm the final product is found in:",
    options: {
      A: "Register A only",
      B: "Registers A and Q together",
      C: "Register M",
      D: "The Q₋₁ bit"
    },
    answer: "B",
    explanation: "After n cycles the 2n-bit product occupies A (high) and Q (low)."
  },
  {
    id: 56,
    session: 3,
    question: "The bias for the IEEE 754 single-precision exponent is:",
    options: {
      A: "127",
      B: "128",
      C: "1023",
      D: "255"
    },
    answer: "A",
    explanation: "Single-precision bias = 2⁷ – 1 = 127."
  },
  {
    id: 57,
    session: 3,
    question: "To encode –6.75 in IEEE 754 single precision the biased exponent is:",
    options: {
      A: "129 (10000001)",
      B: "130",
      C: "126",
      D: "2"
    },
    answer: "A",
    explanation: "6.75 = 1.1011 × 2² → biased exponent = 2 + 127 = 129."
  },
  {
    id: 58,
    session: 3,
    question: "The hidden bit in a normalised IEEE 754 number is:",
    options: {
      A: "Always 0",
      B: "The leading 1 before the binary point (not stored)",
      C: "The sign bit",
      D: "The least-significant fraction bit"
    },
    answer: "B",
    explanation: "Normalised form always has a leading 1 that is implied and not stored."
  },
  {
    id: 59,
    session: 3,
    question: "An IEEE 754 value with exponent all 1s and fraction all 0s represents:",
    options: {
      A: "Zero",
      B: "Infinity",
      C: "NaN",
      D: "A denormalised number"
    },
    answer: "B",
    explanation: "All-ones exponent + zero fraction = ±Infinity."
  },
  {
    id: 60,
    session: 3,
    question: "An IEEE 754 value with exponent all 1s and non-zero fraction represents:",
    options: {
      A: "Infinity",
      B: "NaN",
      C: "Zero",
      D: "A normal number"
    },
    answer: "B",
    explanation: "All-ones exponent + non-zero fraction = Not-a-Number."
  },

  // ---------- Session 4 (Week 2 continued) ----------
  {
    id: 61,
    session: 4,
    question: "Convert 213₁₀ to binary:",
    options: {
      A: "11010101₂",
      B: "11010110₂",
      C: "10101011₂",
      D: "11101001₂"
    },
    answer: "A",
    explanation: "128+64+16+4+1 = 213 → 11010101₂."
  },
  {
    id: 62,
    session: 4,
    question: "213₁₀ in hexadecimal is:",
    options: {
      A: "0xD5",
      B: "0xD4",
      C: "0xE5",
      D: "0xC5"
    },
    answer: "A",
    explanation: "213 = 13×16 + 5 → D5."
  },
  {
    id: 63,
    session: 4,
    question: "8-bit two’s complement of –45 is:",
    options: {
      A: "11010011",
      B: "11010010",
      C: "10110011",
      D: "00101101"
    },
    answer: "A",
    explanation: "+45 = 00101101 → invert → 11010010 → +1 → 11010011."
  },
  {
    id: 64,
    session: 4,
    question: "What is the decimal value of the 8-bit two’s-complement number 11010011?",
    options: {
      A: "–45",
      B: "–53",
      C: "211",
      D: "–211"
    },
    answer: "A",
    explanation: "It is the two’s complement of 45, therefore –45."
  },
  {
    id: 65,
    session: 4,
    question: "In Booth multiplication of 7 × 3 the multiplicand M = 0111 and –M =:",
    options: {
      A: "1001",
      B: "1000",
      C: "0111",
      D: "1111"
    },
    answer: "A",
    explanation: "Invert 0111 → 1000, add 1 → 1001."
  },
  {
    id: 66,
    session: 4,
    question: "Floating-point addition of numbers with very different exponents can lose precision because:",
    options: {
      A: "The smaller significand is shifted right and low-order bits are lost",
      B: "The exponents cannot be equalised",
      C: "Only integers are supported",
      D: "The sign bits collide"
    },
    answer: "A",
    explanation: "Alignment shifts can push significant bits off the end of the significand."
  },
  {
    id: 67,
    session: 4,
    question: "Why should money never be stored in binary floating-point?",
    options: {
      A: "Many decimal fractions (e.g. 0.1) cannot be represented exactly",
      B: "Floating-point is too slow",
      C: "Integers cannot hold currency",
      D: "IEEE 754 does not support decimal"
    },
    answer: "A",
    explanation: "0.1 and many other decimal values have repeating binary expansions."
  },
  {
    id: 68,
    session: 4,
    question: "Convert 101001₂ to octal:",
    options: {
      A: "51₈",
      B: "45₈",
      C: "61₈",
      D: "25₈"
    },
    answer: "A",
    explanation: "Group by 3: 101 001 → 5 1."
  },
  {
    id: 69,
    session: 4,
    question: "The largest positive value in 4-bit two’s complement is:",
    options: {
      A: "+7",
      B: "+8",
      C: "+15",
      D: "+16"
    },
    answer: "A",
    explanation: "Range is –8 to +7."
  },
  {
    id: 70,
    session: 4,
    question: "Arithmetic right shift of a two’s-complement number:",
    options: {
      A: "Fills with 0",
      B: "Copies the sign bit",
      C: "Rotates the bits",
      D: "Always produces a positive result"
    },
    answer: "B",
    explanation: "Arithmetic right shift preserves the sign by filling with the sign bit."
  },
  {
    id: 71,
    session: 4,
    question: "0.1₁₀ in binary is:",
    options: {
      A: "Exactly 0.000110011… (repeating)",
      B: "Exactly 0.1",
      C: "Exactly 0.01",
      D: "Impossible to represent"
    },
    answer: "A",
    explanation: "0.1 has a repeating binary fraction and cannot be stored exactly."
  },
  {
    id: 72,
    session: 4,
    question: "When converting a decimal fraction to binary we:",
    options: {
      A: "Repeatedly divide by 2",
      B: "Repeatedly multiply by 2 and record the integer part",
      C: "Use successive subtraction of powers of 2",
      D: "Convert to hex first"
    },
    answer: "B",
    explanation: "The multiply-by-2 method generates the bits after the binary point."
  },
  {
    id: 73,
    session: 4,
    question: "Packed decimal stores each decimal digit in:",
    options: {
      A: "4 bits",
      B: "8 bits",
      C: "16 bits",
      D: "1 bit"
    },
    answer: "A",
    explanation: "Classic BCD / packed decimal uses 4 bits per digit."
  },
  {
    id: 74,
    session: 4,
    question: "In IEEE 754, denormalised numbers have:",
    options: {
      A: "Exponent all 0s and non-zero fraction",
      B: "Exponent all 1s",
      C: "Sign bit = 1 only",
      D: "Fraction all 0s"
    },
    answer: "A",
    explanation: "Denormals fill the gap around zero when the exponent field is all zeros."
  },
  {
    id: 75,
    session: 4,
    question: "The result of adding two positive two’s-complement numbers that produces a negative result indicates:",
    options: {
      A: "Correct negative answer",
      B: "Overflow",
      C: "Underflow",
      D: "Carry only"
    },
    answer: "B",
    explanation: "Same-sign inputs producing opposite-sign result = overflow."
  },
  {
    id: 76,
    session: 4,
    question: "In the LMC (decimal) the equivalent of a negative flag is set when a result:",
    options: {
      A: "Is greater than 999",
      B: "Goes below 000",
      C: "Equals zero",
      D: "Is even"
    },
    answer: "B",
    explanation: "LMC treats results < 0 as negative."
  },
  {
    id: 77,
    session: 4,
    question: "Convert 4740.625 × 10⁻² to binary (approximate the integer part first):",
    options: {
      A: "Requires conversion of 47.40625",
      B: "Is exactly 1001010.011",
      C: "Cannot be done",
      D: "Is the same as 4740.625"
    },
    answer: "A",
    explanation: "First rewrite as 47.40625 and then convert."
  },
  {
    id: 78,
    session: 4,
    question: "The number of distinct values representable with n-bit two’s complement is:",
    options: {
      A: "2ⁿ",
      B: "2ⁿ – 1",
      C: "2ⁿ⁻¹",
      D: "2ⁿ + 1"
    },
    answer: "A",
    explanation: "There are still 2ⁿ distinct bit patterns."
  },
  {
    id: 79,
    session: 4,
    question: "Sign-magnitude representation has the problem of:",
    options: {
      A: "Two representations of zero",
      B: "Difficulty with addition",
      C: "Both A and B",
      D: "Neither"
    },
    answer: "C",
    explanation: "Both +0 and –0 exist, and addition needs extra sign logic."
  },
  {
    id: 80,
    session: 4,
    question: "Booth’s algorithm is preferred for signed multiplication because:",
    options: {
      A: "It correctly handles negative multipliers/multiplicands and can reduce the number of operations for runs of 1s",
      B: "It is simpler than shift-and-add",
      C: "It works only for positive numbers",
      D: "It requires no extra hardware"
    },
    answer: "A",
    explanation: "Booth works for signed numbers and exploits runs of 1s."
  },

  // ===== WEEK 3 =====
  {
    id: 81,
    session: 5,
    question: "De Morgan’s theorem states that NOT(A · B) equals:",
    options: {
      A: "A̅ + B̅",
      B: "A̅ · B̅",
      C: "A + B",
      D: "A · B"
    },
    answer: "A",
    explanation: "NOT(A AND B) = (NOT A) OR (NOT B)."
  },
  // {
  //   id: 84,
  //   session: 5,
  //   question: "A half-adder produces:",
  //   options: {
  //     A: "Sum = A ⊕ B, Carry = A · B",
  //     B: "Sum = A + B, Carry = A ⊕ B",
  //     C: "Sum = A · B, Carry = A ⊕ B",
  //     D: "Sum = A̅, Carry = B̅"
  //   },
  //   answer: "A",
  //   explanation: "The sum bit is the XOR of the two inputs; the carry is their AND."
  // },
  {
    id: 82,
    session: 5,
    question: "The expression A · B + A · B̅ simplifies to:",
    options: {
      A: "A",
      B: "B",
      C: "A + B",
      D: "0"
    },
    answer: "A",
    explanation: "Factor out A: A(B + B̅) = A·1 = A."
  },
  {
    id: 83,
    session: 5,
    question: "NAND is a universal gate because:",
    options: {
      A: "Any Boolean function can be implemented using only NAND gates",
      B: "It is the fastest gate",
      C: "It uses the fewest transistors",
      D: "It is the only gate that exists"
    },
    answer: "A",
    explanation: "NOT, AND and OR can all be built from NAND gates alone."
  },
  {
    id: 85,
    session: 5,
    question: "A full adder has inputs:",
    options: {
      A: "A, B only",
      B: "A, B, Cin",
      C: "A, B, Cout",
      D: "Two carries"
    },
    answer: "B",
    explanation: "A full adder adds two bits plus a carry-in."
  },
  {
    id: 86,
    session: 5,
    question: "In a ripple-carry adder the carry:",
    options: {
      A: "Propagates from the least-significant bit to the most-significant bit",
      B: "Is calculated in parallel for all bits",
      C: "Is never used",
      D: "Goes only one stage"
    },
    answer: "A",
    explanation: "Each stage waits for the carry from the previous stage → ripple."
  },
  {
    id: 87,
    session: 5,
    question: "An adder/subtractor is formed by:",
    options: {
      A: "Adding XOR gates on the B inputs controlled by a SUB signal and feeding SUB into Cin",
      B: "Using two separate adders",
      C: "Inverting the result",
      D: "Using only OR gates"
    },
    answer: "A",
    explanation: "XOR controlled by SUB inverts B when SUB=1; Cin=SUB supplies the +1."
  },
  {
    id: 88,
    session: 5,
    question: "Overflow detection in a two’s-complement adder/subtractor can be done by:",
    options: {
      A: "XOR of the carry into and out of the sign bit",
      B: "Looking only at the final carry out",
      C: "Checking if the result is zero",
      D: "Counting the number of 1s"
    },
    answer: "A",
    explanation: "Overflow occurs when the carry into the MSB differs from the carry out of the MSB."
  },
  {
    id: 89,
    session: 5,
    question: "A 4-to-1 multiplexer needs how many select lines?",
    options: {
      A: "1",
      B: "2",
      C: "4",
      D: "8"
    },
    answer: "B",
    explanation: "2ⁿ inputs need n select lines → 4 inputs need 2 selects."
  },
  {
    id: 90,
    session: 5,
    question: "A 3-to-8 decoder has:",
    options: {
      A: "3 inputs and 8 outputs (exactly one output active)",
      B: "8 inputs and 3 outputs",
      C: "3 inputs and 3 outputs",
      D: "8 inputs and 8 outputs"
    },
    answer: "A",
    explanation: "A binary decoder activates exactly one of its 2ⁿ outputs."
  },
  {
    id: 91,
    session: 5,
    question: "Memory chip selection is typically performed by a:",
    options: {
      A: "Decoder driven by the higher-order address bits",
      B: "Multiplexer",
      C: "Adder",
      D: "Counter"
    },
    answer: "A",
    explanation: "Address decoders enable the correct memory chip."
  },
  {
    id: 92,
    session: 5,
    question: "An S-R latch with S = 0, R = 0:",
    options: {
      A: "Sets Q to 1",
      B: "Resets Q to 0",
      C: "Holds the previous value",
      D: "Produces an invalid state"
    },
    answer: "C",
    explanation: "Both inputs inactive → the latch remembers its state."
  },
  {
    id: 93,
    session: 5,
    question: "A D flip-flop on the rising edge of the clock:",
    options: {
      A: "Sets Q = D",
      B: "Toggles Q",
      C: "Resets Q",
      D: "Ignores D"
    },
    answer: "A",
    explanation: "Next state of a D flip-flop is simply the value of D."
  },
  {
    id: 94,
    session: 5,
    question: "A J-K flip-flop with J = 1, K = 1:",
    options: {
      A: "Sets",
      B: "Resets",
      C: "Toggles",
      D: "Holds"
    },
    answer: "C",
    explanation: "J=K=1 is the toggle configuration of a J-K flip-flop."
  },
  {
    id: 95,
    session: 5,
    question: "An n-bit register is built from:",
    options: {
      A: "n D flip-flops sharing a common clock",
      B: "n OR gates",
      C: "One big flip-flop",
      D: "n multiplexers"
    },
    answer: "A",
    explanation: "Each flip-flop stores one bit; they are clocked together."
  },
  {
    id: 96,
    session: 5,
    question: "A shift register that performs an arithmetic right shift:",
    options: {
      A: "Copies the sign bit into the vacated position",
      B: "Fills with 0",
      C: "Rotates the bits",
      D: "Always produces a positive number"
    },
    answer: "A",
    explanation: "Arithmetic shifts preserve the sign of two’s-complement numbers."
  },
  {
    id: 97,
    session: 5,
    question: "A synchronous counter differs from a ripple counter in that:",
    options: {
      A: "All flip-flops share the same clock edge",
      B: "Each flip-flop clocks the next",
      C: "It cannot count",
      D: "It uses only SR latches"
    },
    answer: "A",
    explanation: "Synchronous design eliminates the ripple delay."
  },
  {
    id: 98,
    session: 5,
    question: "In a Karnaugh map, groups of 1s must be of size:",
    options: {
      A: "Power of 2 (1, 2, 4, 8 …)",
      B: "Any size",
      C: "Only 2 or 4",
      D: "Odd numbers only"
    },
    answer: "A",
    explanation: "Only power-of-two rectangles are valid for simplification."
  },
  {
    id: 99,
    session: 5,
    question: "Don’t-care cells (X) on a K-map may be:",
    options: {
      A: "Included in a group if they help make a larger group",
      B: "Never used",
      C: "Treated only as 0",
      D: "Grouped by themselves"
    },
    answer: "A",
    explanation: "Don’t-cares can be treated as 1s when beneficial."
  },
  {
    id: 100,
    session: 5,
    question: "The majority function of three variables simplifies (via K-map) to:",
    options: {
      A: "AB + BC + AC",
      B: "A + B + C",
      C: "ABC",
      D: "A ⊕ B ⊕ C"
    },
    answer: "A",
    explanation: "Grouping the four 1s on a 3-variable K-map yields the three pairwise products."
  },
  {
    id: 101,
    session: 6,
    question: "Boolean absorption law: A + A·B =",
    options: {
      A: "A",
      B: "B",
      C: "A·B",
      D: "1"
    },
    answer: "A",
    explanation: "A + A·B = A(1 + B) = A·1 = A."
  },
  {
    id: 102,
    session: 6,
    question: "The dual of A + 0 = A is:",
    options: {
      A: "A · 1 = A",
      B: "A + 1 = 1",
      C: "A · 0 = 0",
      D: "A + A = A"
    },
    answer: "A",
    explanation: "Duality swaps + ↔ · and 0 ↔ 1."
  },
  {
    id: 103,
    session: 6,
    question: "A NOR gate output is 1 only when:",
    options: {
      A: "All inputs are 0",
      B: "All inputs are 1",
      C: "Any input is 1",
      D: "Inputs differ"
    },
    answer: "A",
    explanation: "NOR is the negation of OR."
  },
  {
    id: 104,
    session: 6,
    question: "XOR can be used as a controlled inverter because:",
    options: {
      A: "A ⊕ 1 = A̅ and A ⊕ 0 = A",
      B: "A ⊕ A = 1",
      C: "A ⊕ 0 = 0",
      D: "It is the same as OR"
    },
    answer: "A",
    explanation: "XORing with 1 flips the bit; XORing with 0 leaves it unchanged."
  },
  {
    id: 105,
    session: 6,
    question: "The minimum number of 2-input NAND gates needed to implement a 2-input AND is:",
    options: {
      A: "1",
      B: "2",
      C: "3",
      D: "4"
    },
    answer: "B",
    explanation: "NAND followed by a NAND used as inverter."
  },
  {
    id: 106,
    session: 6,
    question: "In a 4-bit ripple-carry adder the worst-case delay is proportional to:",
    options: {
      A: "4 gate delays (one per stage)",
      B: "1 gate delay",
      C: "16 gate delays",
      D: "Independent of bit width"
    },
    answer: "A",
    explanation: "Carry must ripple through all four stages."
  },
  {
    id: 107,
    session: 6,
    question: "A transparent latch:",
    options: {
      A: "Follows the data input while the enable is active",
      B: "Changes only on a clock edge",
      C: "Has no enable",
      D: "Is edge-triggered only"
    },
    answer: "A",
    explanation: "While enable is high the output tracks the input."
  },
  {
    id: 108,
    session: 6,
    question: "The program counter is essentially a:",
    options: {
      A: "Counter (register that increments)",
      B: "Combinational circuit only",
      C: "Multiplexer",
      D: "Decoder"
    },
    answer: "A",
    explanation: "PC is a register that normally increments each cycle."
  },
  {
    id: 109,
    session: 6,
    question: "To implement F = A·B + C with gates you need:",
    options: {
      A: "One AND and one OR",
      B: "Two ANDs",
      C: "Only NAND gates",
      D: "Only XOR"
    },
    answer: "A",
    explanation: "Simple two-level realisation."
  },
  {
    id: 110,
    session: 6,
    question: "Gray-code ordering is used in K-maps so that:",
    options: {
      A: "Adjacent cells differ by only one bit",
      B: "Cells are in binary counting order",
      C: "Don’t-cares are easier",
      D: "The map is square"
    },
    answer: "A",
    explanation: "Only then can adjacent 1s be combined."
  },
  {
    id: 111,
    session: 6,
    question: "A 2-to-4 decoder with inputs A1 A0 = 10 activates which output?",
    options: {
      A: "D0",
      B: "D1",
      C: "D2",
      D: "D3"
    },
    answer: "C",
    explanation: "Binary 10 = decimal 2 → D2."
  },
  {
    id: 112,
    session: 6,
    question: "The carry-out of a full adder is 1 when:",
    options: {
      A: "At least two of the three inputs are 1",
      B: "Exactly one input is 1",
      C: "All three inputs are 0",
      D: "The sum is 1"
    },
    answer: "A",
    explanation: "Majority function of the three inputs."
  },
  {
    id: 113,
    session: 6,
    question: "An 8-bit register requires how many D flip-flops?",
    options: {
      A: "8",
      B: "4",
      C: "16",
      D: "1"
    },
    answer: "A",
    explanation: "One flip-flop per bit."
  },
  {
    id: 114,
    session: 6,
    question: "When J = 0 and K = 0 a J-K flip-flop:",
    options: {
      A: "Holds its state",
      B: "Toggles",
      C: "Sets",
      D: "Resets"
    },
    answer: "A",
    explanation: "J=K=0 is the no-change condition."
  },
  {
    id: 115,
    session: 6,
    question: "The main advantage of a synchronous counter over a ripple counter is:",
    options: {
      A: "All bits change simultaneously (no ripple delay)",
      B: "Fewer gates",
      C: "Lower power",
      D: "It needs no clock"
    },
    answer: "A",
    explanation: "No cumulative propagation delay."
  },
  {
    id: 116,
    session: 6,
    question: "Simplifying F = A·B + A·B̅ + C using Boolean algebra yields:",
    options: {
      A: "A + C",
      B: "B + C",
      C: "A·B + C",
      D: "A̅ + C"
    },
    answer: "A",
    explanation: "A·B + A·B̅ = A, then A + C."
  },
  {
    id: 117,
    session: 6,
    question: "A circuit whose output depends only on current inputs (no memory) is:",
    options: {
      A: "Combinational",
      B: "Sequential",
      C: "Asynchronous only",
      D: "A latch"
    },
    answer: "A",
    explanation: "Definition of combinational logic."
  },
  {
    id: 118,
    session: 6,
    question: "The forbidden state of an S-R latch is:",
    options: {
      A: "S = 1, R = 1",
      B: "S = 0, R = 0",
      C: "S = 1, R = 0",
      D: "S = 0, R = 1"
    },
    answer: "A",
    explanation: "Both set and reset asserted simultaneously leads to an undefined state."
  },
  {
    id: 119,
    session: 6,
    question: "In Logisim (or any simulator) the correct way to verify a combinational circuit is to:",
    options: {
      A: "Test every row of the truth table",
      B: "Test only the all-zero input",
      C: "Test only the all-one input",
      D: "Look at the schematic only"
    },
    answer: "A",
    explanation: "Exhaustive testing of all input combinations."
  },
  {
    id: 120,
    session: 6,
    question: "A 5-variable K-map would have how many cells?",
    options: {
      A: "32",
      B: "16",
      C: "64",
      D: "8"
    },
    answer: "A",
    explanation: "2⁵ = 32 cells."
  },

  // ===== WEEK 4 =====
  {
    id: 121,
    session: 7,
    question: "The basic instruction cycle consists of:",
    options: {
      A: "Fetch and Execute",
      B: "Decode only",
      C: "Write-back only",
      D: "Interrupt only"
    },
    answer: "A",
    explanation: "Every instruction is first fetched from memory, then executed."
  },
  {
    id: 122,
    session: 7,
    question: "In the fetch cycle the first micro-operation is usually:",
    options: {
      A: "MAR ← PC",
      B: "IR ← MBR",
      C: "PC ← PC + 1",
      D: "AC ← MBR"
    },
    answer: "A",
    explanation: "The address of the next instruction is sent to memory."
  },
  {
    id: 123,
    session: 7,
    question: "After the instruction is fetched, the PC is:",
    options: {
      A: "Incremented",
      B: "Decremented",
      C: "Left unchanged",
      D: "Loaded from memory"
    },
    answer: "A",
    explanation: "PC is updated to point to the following instruction."
  },
  {
    id: 124,
    session: 7,
    question: "The register that holds the instruction currently being executed is the:",
    options: {
      A: "IR",
      B: "PC",
      C: "MAR",
      D: "AC"
    },
    answer: "A",
    explanation: "Instruction Register."
  },
  {
    id: 125,
    session: 7,
    question: "The register that holds the address for a memory access is the:",
    options: {
      A: "MAR",
      B: "MBR",
      C: "IR",
      D: "PC"
    },
    answer: "A",
    explanation: "Memory Address Register."
  },
  {
    id: 126,
    session: 7,
    question: "In the hypothetical 16-bit machine (4-bit opcode + 12-bit address) the instruction 1940 means:",
    options: {
      A: "Load AC from address 940",
      B: "Store AC at address 940",
      C: "Add address 940 to AC",
      D: "Jump to 940"
    },
    answer: "A",
    explanation: "Opcode 1 = Load, address = 940."
  },
  {
    id: 127,
    session: 7,
    question: "Register-transfer notation MAR ← PC means:",
    options: {
      A: "Copy the contents of PC into MAR",
      B: "Copy MAR into PC",
      C: "Add PC to MAR",
      D: "Clear both"
    },
    answer: "A",
    explanation: "Standard RTN assignment."
  },
  {
    id: 128,
    session: 7,
    question: "An LMC instruction 520 means:",
    options: {
      A: "Load the contents of mailbox 20 into the calculator",
      B: "Store the calculator into mailbox 20",
      C: "Add mailbox 20",
      D: "Branch to 20"
    },
    answer: "A",
    explanation: "5xx = LDA xx."
  },
  {
    id: 129,
    session: 7,
    question: "The LMC opcode for OUT is:",
    options: {
      A: "902",
      B: "901",
      C: "000",
      D: "6xx"
    },
    answer: "A",
    explanation: "902 = OUT."
  },
  {
    id: 130,
    session: 7,
    question: "The LMC instruction that stops the program is:",
    options: {
      A: "HLT (000)",
      B: "BRA",
      C: "BRZ",
      D: "INP"
    },
    answer: "A",
    explanation: "000 = HLT."
  },
  {
    id: 131,
    session: 7,
    question: "Interrupts are needed primarily because:",
    options: {
      A: "I/O devices are much slower than the CPU",
      B: "The CPU is too slow",
      C: "Memory is too small",
      D: "Programs never finish"
    },
    answer: "A",
    explanation: "Without interrupts the CPU would waste time polling slow devices."
  },
  {
    id: 132,
    session: 7,
    question: "The four main classes of interrupts are:",
    options: {
      A: "Program, Timer, I/O, Hardware failure",
      B: "Software, Hardware, Nested, External",
      C: "Maskable, Non-maskable, Fast, Slow",
      D: "Only I/O and Timer"
    },
    answer: "A",
    explanation: "Standard classification used in the course."
  },
  {
    id: 133,
    session: 7,
    question: "Before an interrupt handler runs, the processor must:",
    options: {
      A: "Save the current context (PC and registers)",
      B: "Clear all memory",
      C: "Reset the clock",
      D: "Disable the cache"
    },
    answer: "A",
    explanation: "Context must be preserved so the interrupted program can resume."
  },
  {
    id: 134,
    session: 7,
    question: "Nested interrupts with priorities allow:",
    options: {
      A: "A higher-priority interrupt to interrupt a lower-priority handler",
      B: "Only one interrupt at a time",
      C: "Interrupts to be ignored",
      D: "The user program to continue"
    },
    answer: "A",
    explanation: "Priority nesting improves responsiveness for urgent events."
  },
  {
    id: 135,
    session: 7,
    question: "n address lines can address how many locations?",
    options: {
      A: "2ⁿ",
      B: "n²",
      C: "2n",
      D: "n!"
    },
    answer: "A",
    explanation: "Each address line doubles the addressable space → 2ⁿ unique addresses."
  },

  // ===== WEEK 5 =====
  {
    id: 136,
    session: 7,
    question: "20 address lines can address:",
    options: {
      A: "1 M locations",
      B: "64 K locations",
      C: "4 G locations",
      D: "16 M locations"
    },
    answer: "A",
    explanation: "2²⁰ = 1 048 576 ≈ 1 M."
  },
  {
    id: 137,
    session: 7,
    question: "32 address lines can address:",
    options: {
      A: "4 G locations",
      B: "1 G locations",
      C: "64 M locations",
      D: "16 M locations"
    },
    answer: "A",
    explanation: "2³² = 4 294 967 296 ≈ 4 G."
  },
  {
    id: 138,
    session: 7,
    question: "A system bus contains three main groups of lines:",
    options: {
      A: "Data, Address, Control",
      B: "Power, Ground, Clock",
      C: "Input, Output, Interrupt",
      D: "Read, Write, Execute"
    },
    answer: "A",
    explanation: "Classic three groups of bus lines."
  },
  {
    id: 139,
    session: 7,
    question: "The width of the data bus determines:",
    options: {
      A: "How many bits are transferred in one bus cycle",
      B: "The maximum memory size",
      C: "The clock frequency",
      D: "The number of interrupts"
    },
    answer: "A",
    explanation: "Data-bus width = bits transferred per cycle."
  },
  {
    id: 140,
    session: 7,
    question: "Shared buses have the disadvantage that:",
    options: {
      A: "Only one device can transmit at a time (bottleneck)",
      B: "They are too fast",
      C: "They use too little power",
      D: "They cannot carry addresses"
    },
    answer: "A",
    explanation: "A shared medium allows only one transmitter at a time."
  },

  // ---------- Session 8 (Week 4 continued) ----------
  {
    id: 141,
    session: 8,
    question: "Point-to-point interconnects (e.g. QPI, UPI, PCIe) allow:",
    options: {
      A: "Multiple simultaneous transfers",
      B: "Only one transfer at a time",
      C: "No addressing",
      D: "Only memory traffic"
    },
    answer: "A",
    explanation: "Dedicated links remove the shared-bus bottleneck."
  },
  {
    id: 142,
    session: 8,
    question: "PCIe uses:",
    options: {
      A: "Point-to-point serial links organised in lanes",
      B: "A shared parallel bus",
      C: "Only wireless",
      D: "Optical only"
    },
    answer: "A",
    explanation: "PCIe is a high-speed serial point-to-point interconnect."
  },
  {
    id: 143,
    session: 8,
    question: "A PCIe x16 link has:",
    options: {
      A: "16 lanes",
      B: "16 bits of parallel data",
      C: "16 GHz clock",
      D: "16 devices"
    },
    answer: "A",
    explanation: "x16 means sixteen lanes."
  },
  {
    id: 144,
    session: 8,
    question: "Each new PCIe generation roughly:",
    options: {
      A: "Doubles the bandwidth per lane",
      B: "Halves the bandwidth",
      C: "Keeps bandwidth constant",
      D: "Changes only the voltage"
    },
    answer: "A",
    explanation: "PCIe 3 → 4 → 5 each roughly doubled the per-lane rate."
  },
  {
    id: 145,
    session: 8,
    question: "In the LMC, after fetching the instruction the little man:",
    options: {
      A: "Increments the program counter",
      B: "Decrements the program counter",
      C: "Clears the accumulator",
      D: "Halts"
    },
    answer: "A",
    explanation: "PC is updated during the fetch phase."
  },
  {
    id: 146,
    session: 8,
    question: "Counting the number of memory accesses in a simple load-add-store sequence typically requires:",
    options: {
      A: "One access for each instruction fetch plus data accesses",
      B: "Only data accesses",
      C: "Only instruction fetches",
      D: "No memory accesses"
    },
    answer: "A",
    explanation: "Every instruction must be fetched; loads and stores add extra data accesses."
  },
  {
    id: 147,
    session: 8,
    question: "The I/O address register (I/O AR) and I/O buffer register (I/O BR) are analogous to:",
    options: {
      A: "MAR and MBR for memory",
      B: "PC and IR",
      C: "AC and MQ",
      D: "Only the accumulator"
    },
    answer: "A",
    explanation: "They perform the same role for I/O devices."
  },
  {
    id: 148,
    session: 8,
    question: "When an interrupt occurs the processor finishes the current instruction before:",
    options: {
      A: "Saving context and jumping to the handler",
      B: "Resetting",
      C: "Ignoring the interrupt",
      D: "Clearing memory"
    },
    answer: "A",
    explanation: "Interrupts are recognised at instruction boundaries."
  },
  {
    id: 149,
    session: 8,
    question: "Byte-addressable memory with 32 address lines can contain:",
    options: {
      A: "4 GB",
      B: "4 MB",
      C: "32 GB",
      D: "2³² bits"
    },
    answer: "A",
    explanation: "2³² bytes = 4 GiB."
  },
  {
    id: 150,
    session: 8,
    question: "Word-addressable memory (4-byte words) with the same 32 address lines would contain:",
    options: {
      A: "16 GB",
      B: "4 GB",
      C: "1 GB",
      D: "2 GB"
    },
    answer: "A",
    explanation: "Each address points to 4 bytes → 2³² × 4 = 16 GiB."
  },
  {
    id: 151,
    session: 8,
    question: "The control lines on a bus include signals such as:",
    options: {
      A: "Memory Read, Memory Write, Interrupt Request, Bus Grant",
      B: "Only data bits",
      C: "Only address bits",
      D: "Power rails"
    },
    answer: "A",
    explanation: "Control lines coordinate the use of the data and address lines."
  },
  {
    id: 152,
    session: 8,
    question: "Direct Memory Access (DMA) allows:",
    options: {
      A: "An I/O device to transfer data directly to/from memory without continuous CPU intervention",
      B: "Only the CPU to access memory",
      C: "Interrupts to be disabled permanently",
      D: "No data movement"
    },
    answer: "A",
    explanation: "DMA off-loads bulk transfers from the CPU."
  },
  {
    id: 153,
    session: 8,
    question: "In a nested-interrupt scenario with priorities (communications > disk > printer), a communications interrupt arriving while the printer handler is running will:",
    options: {
      A: "Pre-empt the printer handler",
      B: "Wait until the printer finishes",
      C: "Be ignored",
      D: "Reset the system"
    },
    answer: "A",
    explanation: "Higher priority interrupts nest."
  },
  {
    id: 154,
    session: 8,
    question: "The LMC mnemonic STA xx is machine code:",
    options: {
      A: "3xx",
      B: "5xx",
      C: "1xx",
      D: "2xx"
    },
    answer: "A",
    explanation: "3xx = STA."
  },
  {
    id: 155,
    session: 8,
    question: "The LMC mnemonic ADD xx is machine code:",
    options: {
      A: "1xx",
      B: "2xx",
      C: "3xx",
      D: "5xx"
    },
    answer: "A",
    explanation: "1xx = ADD."
  },
  {
    id: 156,
    session: 8,
    question: "After a successful BRZ the program counter:",
    options: {
      A: "Is loaded with the target address",
      B: "Continues sequentially",
      C: "Is cleared",
      D: "Is decremented"
    },
    answer: "A",
    explanation: "BRZ changes the PC when the accumulator is zero."
  },
  {
    id: 157,
    session: 8,
    question: "The system interconnection in the classic von Neumann model is typically realised as:",
    options: {
      A: "A bus",
      B: "A single wire",
      C: "Optical only",
      D: "Wireless"
    },
    answer: "A",
    explanation: "The classic system bus."
  },
  {
    id: 158,
    session: 8,
    question: "Modern high-performance systems replaced the classic shared front-side bus with:",
    options: {
      A: "Point-to-point links (QPI/UPI) and PCIe",
      B: "Wider shared buses only",
      C: "No interconnection",
      D: "Only memory buses"
    },
    answer: "A",
    explanation: "Point-to-point fabrics scale better."
  },
  {
    id: 159,
    session: 8,
    question: "The root complex in a PCIe hierarchy:",
    options: {
      A: "Connects the processor/memory to the PCIe fabric",
      B: "Is a leaf device",
      C: "Is only a switch",
      D: "Handles only graphics"
    },
    answer: "A",
    explanation: "Root complex is the interface between CPU/memory and the PCIe tree."
  },
  {
    id: 160,
    session: 8,
    question: "A PCIe 4.0 x4 link has roughly twice the bandwidth of a PCIe 3.0 x4 link because:",
    options: {
      A: "Each generation approximately doubles per-lane speed",
      B: "It uses more lanes",
      C: "The clock is the same",
      D: "Encoding changed to lower overhead only"
    },
    answer: "A",
    explanation: "Per-lane data rate roughly doubles each generation."
  },

  // ---------- Session 9 (Week 5) ----------
  {
    id: 161,
    session: 9,
    question: "The four elements of a machine instruction are:",
    options: {
      A: "Opcode, source operand(s), result operand, next-instruction reference",
      B: "Only opcode and address",
      C: "Clock, data, control, address",
      D: "Fetch, decode, execute, write-back"
    },
    answer: "A",
    explanation: "These four pieces of information must be present (explicitly or implicitly)."
  },
  {
    id: 162,
    session: 9,
    question: "A three-address instruction format typically looks like:",
    options: {
      A: "ADD A, B, C (A ← B + C)",
      B: "ADD A, B (A ← A + B)",
      C: "ADD A (AC ← AC + A)",
      D: "ADD (stack)"
    },
    answer: "A",
    explanation: "Three distinct addresses for the two sources and the destination."
  },
  {
    id: 163,
    session: 9,
    question: "A one-address machine (such as the LMC) uses the accumulator as:",
    options: {
      A: "The implicit second operand / result location",
      B: "Only a temporary",
      C: "The program counter",
      D: "An I/O port"
    },
    answer: "A",
    explanation: "The accumulator is the implied operand for almost every instruction."
  },
  {
    id: 164,
    session: 9,
    question: "Zero-address instructions obtain operands from:",
    options: {
      A: "The top of a stack",
      B: "Immediate fields only",
      C: "Memory only",
      D: "I/O devices only"
    },
    answer: "A",
    explanation: "Stack machines use zero-address arithmetic instructions."
  },
  {
    id: 165,
    session: 9,
    question: "Big-endian byte ordering stores:",
    options: {
      A: "The most-significant byte at the lowest address",
      B: "The least-significant byte at the lowest address",
      C: "Bytes in random order",
      D: "Only one byte"
    },
    answer: "A",
    explanation: "Big-endian = big end (MSB) first. Little-endian stores the LSB at the lowest address."
  },
  {
    id: 166,
    session: 9,
    question: "Little-endian byte ordering stores:",
    options: {
      A: "The least-significant byte at the lowest address",
      B: "The most-significant byte at the lowest address",
      C: "Bytes in random order",
      D: "Only one byte"
    },
    answer: "A",
    explanation: "Little end (LSB) first."
  },
  {
    id: 167,
    session: 9,
    question: "For the 32-bit value 0x12345678 stored at address 200, little-endian layout is:",
    options: {
      A: "78 56 34 12",
      B: "12 34 56 78",
      C: "12 56 34 78",
      D: "78 34 56 12"
    },
    answer: "A",
    explanation: "LSB (78) is stored at the lowest address."
  },
  {
    id: 168,
    session: 9,
    question: "AND with a mask is typically used to:",
    options: {
      A: "Clear selected bits",
      B: "Set selected bits",
      C: "Flip selected bits",
      D: "Rotate bits"
    },
    answer: "A",
    explanation: "Bits that are 0 in the mask become 0 in the result."
  },
  {
    id: 169,
    session: 9,
    question: "OR with a mask is typically used to:",
    options: {
      A: "Set selected bits",
      B: "Clear selected bits",
      C: "Flip selected bits",
      D: "Test bits"
    },
    answer: "A",
    explanation: "Bits that are 1 in the mask become 1 in the result."
  },
  {
    id: 170,
    session: 9,
    question: "XOR with a mask is typically used to:",
    options: {
      A: "Flip (toggle) selected bits",
      B: "Clear bits",
      C: "Set bits",
      D: "Shift bits"
    },
    answer: "A",
    explanation: "XOR with 1 inverts a bit; XOR with 0 leaves it unchanged."
  },
  {
    id: 171,
    session: 9,
    question: "A logical right shift of 10100110 produces:",
    options: {
      A: "01010011",
      B: "11010011",
      C: "01001100",
      D: "01010011 (with sign extension)"
    },
    answer: "A",
    explanation: "Logical shift fills with 0."
  },
  {
    id: 172,
    session: 9,
    question: "An arithmetic right shift of 10100110 produces:",
    options: {
      A: "11010011",
      B: "01010011",
      C: "01001101",
      D: "10100110"
    },
    answer: "A",
    explanation: "Arithmetic right shift copies the sign bit."
  },
  {
    id: 173,
    session: 9,
    question: "Condition codes / flags commonly include:",
    options: {
      A: "Z (zero), N (negative), C (carry), V (overflow)",
      B: "Only the program counter",
      C: "Only interrupt flags",
      D: "Cache-hit flags"
    },
    answer: "A",
    explanation: "These four flags are almost universal."
  },
  {
    id: 174,
    session: 9,
    question: "A conditional branch tests:",
    options: {
      A: "One or more condition-code flags",
      B: "The opcode only",
      C: "The memory address only",
      D: "The clock"
    },
    answer: "A",
    explanation: "Branches examine the flags set by previous arithmetic/logic instructions."
  },
  {
    id: 175,
    session: 9,
    question: "The CALL instruction typically:",
    options: {
      A: "Saves the return address (usually on the stack) then jumps to the procedure",
      B: "Only jumps",
      C: "Only pushes data",
      D: "Halts"
    },
    answer: "A",
    explanation: "Call must remember where to return."
  },
  {
    id: 176,
    session: 9,
    question: "The RETURN instruction:",
    options: {
      A: "Pops the return address and jumps to it",
      B: "Pushes a new address",
      C: "Clears the stack",
      D: "Resets the machine"
    },
    answer: "A",
    explanation: "Return restores the saved PC."
  },
  {
    id: 177,
    session: 9,
    question: "In the LMC, to test whether two values A and B are equal you:",
    options: {
      A: "Load A, SUB B, then BRZ",
      B: "Use a dedicated CMP instruction",
      C: "Use AND",
      D: "Use XOR"
    },
    answer: "A",
    explanation: "Subtract and test for zero."
  },
  {
    id: 178,
    session: 9,
    question: "In the LMC, BRP branches when the accumulator is:",
    options: {
      A: "Zero or positive",
      B: "Strictly positive",
      C: "Negative",
      D: "Zero only"
    },
    answer: "A",
    explanation: "BRP treats zero as non-negative."
  },
  {
    id: 179,
    session: 9,
    question: "A typical LMC loop structure requires:",
    options: {
      A: "Initialise → work → update → test → branch back",
      B: "Only a single BRA",
      C: "No test",
      D: "Only HLT"
    },
    answer: "A",
    explanation: "Classic loop skeleton."
  },
  {
    id: 180,
    session: 9,
    question: "Why are DAT directives placed after HLT?",
    options: {
      A: "So they are never executed as instructions",
      B: "So they execute first",
      C: "Assembler requirement only",
      D: "They must be in the middle"
    },
    answer: "A",
    explanation: "Data must not be fetched as instructions."
  },

  // ---------- Session 10 (Week 5 continued) ----------
  {
    id: 181,
    session: 10,
    question: "ASCII code for ‘A’ is:",
    options: {
      A: "65 (0x41)",
      B: "97",
      C: "48",
      D: "32"
    },
    answer: "A",
    explanation: "Standard ASCII value of uppercase A."
  },
  {
    id: 182,
    session: 10,
    question: "Packed decimal stores two digits per byte (or one digit + sign):",
    options: {
      A: "True for classic packed BCD",
      B: "Always one digit per byte",
      C: "Uses floating-point format",
      D: "Is identical to binary integers"
    },
    answer: "A",
    explanation: "Packed BCD packs two decimal digits into one byte."
  },
  {
    id: 183,
    session: 10,
    question: "The LMC has no multiply instruction; multiplication must be performed by:",
    options: {
      A: "Repeated addition (or a programmed loop)",
      B: "A single ADD",
      C: "Shifting only",
      D: "It is impossible"
    },
    answer: "A",
    explanation: "Students implement multiplication with a loop of ADDs."
  },
  {
    id: 184,
    session: 10,
    question: "Stack-based evaluation of (A – B) / (C + D × E) would use a sequence of:",
    options: {
      A: "PUSH / arithmetic / POP operations",
      B: "Only three-address instructions",
      C: "Only one-address instructions",
      D: "No stack"
    },
    answer: "A",
    explanation: "Zero-address machines rely on the stack."
  },
  {
    id: 185,
    session: 10,
    question: "The number of addresses in an instruction affects:",
    options: {
      A: "Instruction length and the number of instructions needed for a given task",
      B: "Only the clock rate",
      C: "Only the cache size",
      D: "Nothing"
    },
    answer: "A",
    explanation: "Fewer addresses → shorter instructions but more of them."
  },
  {
    id: 186,
    session: 10,
    question: "Immediate addressing means the operand is:",
    options: {
      A: "Contained inside the instruction itself",
      B: "In a register",
      C: "In memory",
      D: "On the stack only"
    },
    answer: "A",
    explanation: "The value is part of the instruction encoding."
  },
  {
    id: 187,
    session: 10,
    question: "Register addressing is faster than memory addressing because:",
    options: {
      A: "Registers are inside the CPU and have very short access time",
      B: "Registers are larger",
      C: "Memory is always cached",
      D: "There are more registers than memory locations"
    },
    answer: "A",
    explanation: "Register access is typically one cycle; memory is many cycles."
  },
  {
    id: 188,
    session: 10,
    question: "A logical shift left by one bit is equivalent to:",
    options: {
      A: "Multiplication by 2 (for unsigned)",
      B: "Division by 2",
      C: "Negation",
      D: "Rotation"
    },
    answer: "A",
    explanation: "Shifting left multiplies by two."
  },
  {
    id: 189,
    session: 10,
    question: "Condition-code flags are set by:",
    options: {
      A: "Arithmetic and logic instructions",
      B: "Only branch instructions",
      C: "Only load instructions",
      D: "The clock"
    },
    answer: "A",
    explanation: "ALU operations update the flags."
  },
  {
    id: 190,
    session: 10,
    question: "In a procedure call the return address is most commonly saved:",
    options: {
      A: "On the stack",
      B: "In a fixed memory location",
      C: "In the accumulator only",
      D: "Nowhere"
    },
    answer: "A",
    explanation: "The stack supports nested calls and recursion."
  },
  {
    id: 191,
    session: 10,
    question: "The LMC instruction BRA is:",
    options: {
      A: "Unconditional branch",
      B: "Branch if zero",
      C: "Branch if positive",
      D: "Halt"
    },
    answer: "A",
    explanation: "BRA always changes the PC."
  },
  {
    id: 192,
    session: 10,
    question: "To implement “if A ≥ B then …” in the LMC you typically:",
    options: {
      A: "LDA A, SUB B, BRP then-clause",
      B: "Use a single comparison instruction",
      C: "Use only BRZ",
      D: "It cannot be done"
    },
    answer: "A",
    explanation: "Subtract and branch if the result is non-negative."
  },
  {
    id: 193,
    session: 10,
    question: "Character data is stored using codes such as:",
    options: {
      A: "ASCII or Unicode",
      B: "Only binary integers",
      C: "Only floating-point",
      D: "Only packed decimal"
    },
    answer: "A",
    explanation: "Text is encoded with character sets."
  },
  {
    id: 194,
    session: 10,
    question: "Logical data treats a word as:",
    options: {
      A: "A collection of independent bits / flags",
      B: "A single integer only",
      C: "A floating-point number",
      D: "An address only"
    },
    answer: "A",
    explanation: "Bitwise operations treat the word as a set of flags."
  },
  {
    id: 195,
    session: 10,
    question: "The main reason RISC architectures favour many registers is:",
    options: {
      A: "To reduce memory traffic (most operands stay in registers)",
      B: "To make instructions longer",
      C: "To support only stack operations",
      D: "To eliminate the PC"
    },
    answer: "A",
    explanation: "Register-register operations avoid slow memory accesses."
  },
  {
    id: 196,
    session: 10,
    question: "A rotate operation differs from a shift in that:",
    options: {
      A: "The bit that falls off one end is fed back into the other end",
      B: "Bits are lost",
      C: "The sign is always preserved",
      D: "It multiplies by 2"
    },
    answer: "A",
    explanation: "Rotate is a circular shift."
  },
  {
    id: 197,
    session: 10,
    question: "In the LMC, after SUB the accumulator may become negative; the next useful instruction is often:",
    options: {
      A: "A BRP or BRZ test, or a reload of a needed value",
      B: "Another SUB",
      C: "HLT only",
      D: "INP"
    },
    answer: "A",
    explanation: "You usually test the sign or restore a previous value."
  },
  {
    id: 198,
    session: 10,
    question: "The expression Y = (A – B) / (C + D × E) requires how many instructions on a typical three-address machine (ignoring loads)?",
    options: {
      A: "About 4",
      B: "About 8",
      C: "About 12",
      D: "1"
    },
    answer: "A",
    explanation: "Four three-address instructions suffice."
  },
  {
    id: 199,
    session: 10,
    question: "On a one-address machine the same expression requires more instructions because:",
    options: {
      A: "Intermediate results must be stored and reloaded via the accumulator",
      B: "There are no arithmetic instructions",
      C: "The stack is mandatory",
      D: "Immediate operands are forbidden"
    },
    answer: "A",
    explanation: "Only one operand can be named; the accumulator is the other."
  }
  {
    id: 200,
    session: 10,
    question: "The ultimate measure of performance when comparing two machines with different instruction sets is:",
    options: {
      A: "The time taken to run a real workload (execution time)",
      B: "Peak MIPS rating",
      C: "Clock frequency alone",
      D: "Number of registers"
    },
    answer: "A",
    explanation: "MIPS and clock rate can be misleading across different ISAs. Real execution time on a workload is the only reliable comparison."
  }

  // ======================================================
  // PASTE THE REMAINING QUESTIONS HERE FOLLOWING THE SAME
  // STRUCTURE. Each object needs:
  // id, session (1-10), question, options {A,B,C,D},
  // answer ("A"|"B"|"C"|"D"), explanation
  // ======================================================
];

// ========== STATE ==========
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let timerInterval = null;
let timeLeft = 60;
const DEFAULT_TIME = 60;
let startTime = null;
let totalTimeTaken = 0;
let userAnswers = []; // {id, selected, correct}

// ========== DOM ==========
const sessionSelect = document.getElementById('sessionSelect');
const startBtn = document.getElementById('startBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const quizCard = document.getElementById('quizCard');
const summaryCard = document.getElementById('summaryCard');
const sessionBar = document.getElementById('sessionBar');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const timerEl = document.getElementById('timer');
const timeLeftEl = document.getElementById('timeLeft');
const progressBar = document.getElementById('progressBar');
const questionCounter = document.getElementById('questionCounter');
const sessionTitle = document.getElementById('sessionTitle');
const darkModeToggle = document.getElementById('darkModeToggle');
const restartBtn = document.getElementById('restartBtn');
const backToSessionsBtn = document.getElementById('backToSessionsBtn');

// ========== EVENT LISTENERS ==========
startBtn.addEventListener('click', startQuiz);
shuffleBtn.addEventListener('click', () => {
  startQuiz(true);
});
nextBtn.addEventListener('click', nextQuestion);
darkModeToggle.addEventListener('click', toggleDarkMode);
restartBtn.addEventListener('click', () => startQuiz(false));
backToSessionsBtn.addEventListener('click', showSessionBar);

document.addEventListener('keydown', handleKeyboard);

// ========== FUNCTIONS ==========
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  darkModeToggle.textContent = isDark ? '🌙' : '☀️';
}

function getSessionQuestions(sessionValue) {
  if (sessionValue === 'all') return [...questions];
  const s = parseInt(sessionValue);
  return questions.filter(q => q.session === s);
}

function startQuiz(shuffle = false) {
  const sessionVal = sessionSelect.value;
  currentQuestions = getSessionQuestions(sessionVal);

  if (currentQuestions.length === 0) {
    alert('No questions available for this session yet. Add more questions to the array.');
    return;
  }

  if (shuffle) {
    currentQuestions = shuffleArray([...currentQuestions]);
  }

  currentIndex = 0;
  score = 0;
  userAnswers = [];
  startTime = Date.now();
  totalTimeTaken = 0;

  sessionBar.hidden = true;
  summaryCard.hidden = true;
  quizCard.hidden = false;

  loadQuestion();
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadQuestion() {
  clearInterval(timerInterval);
  answered = false;
  nextBtn.disabled = true;
  feedback.hidden = true;
  feedback.className = 'feedback';

  const q = currentQuestions[currentIndex];
  const total = currentQuestions.length;

  sessionTitle.textContent = sessionSelect.value === 'all'
    ? 'All Questions'
    : `Session ${sessionSelect.value}`;
  questionCounter.textContent = `Question ${currentIndex + 1} of ${total}`;
  progressBar.style.width = `${((currentIndex) / total) * 100}%`;

  questionText.textContent = q.question;
  optionsContainer.innerHTML = '';

  ['A', 'B', 'C', 'D'].forEach(letter => {
    const div = document.createElement('div');
    div.className = 'option';
    div.dataset.letter = letter;
    div.innerHTML = `<span class="option-letter">${letter}.</span> <span>${q.options[letter]}</span>`;
    div.addEventListener('click', () => selectOption(letter));
    optionsContainer.appendChild(div);
  });

  // Timer
  timeLeft = DEFAULT_TIME;
  timeLeftEl.textContent = timeLeft;
  timerEl.classList.remove('warning');
  timerInterval = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 10) timerEl.classList.add('warning');
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function selectOption(letter) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const q = currentQuestions[currentIndex];
  const options = document.querySelectorAll('.option');
  const isCorrect = letter === q.answer;

  if (isCorrect) score++;

  userAnswers.push({
    id: q.id,
    selected: letter,
    correct: q.answer,
    isCorrect
  });

  options.forEach(opt => {
    opt.classList.add('disabled');
    const optLetter = opt.dataset.letter;
    if (optLetter === q.answer) {
      opt.classList.add('correct');
    } else if (optLetter === letter && !isCorrect) {
      opt.classList.add('incorrect');
    }
  });

  // Feedback
  feedback.hidden = false;
  if (isCorrect) {
    feedback.className = 'feedback correct';
    feedback.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
  } else {
    feedback.className = 'feedback incorrect';
    feedback.innerHTML = `<strong>Incorrect.</strong> The correct answer is <strong>${q.answer}</strong>. ${q.explanation}`;
  }

  nextBtn.disabled = false;
  nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? 'Finish Session' : 'Next Question';
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  const q = currentQuestions[currentIndex];

  userAnswers.push({
    id: q.id,
    selected: null,
    correct: q.answer,
    isCorrect: false
  });

  document.querySelectorAll('.option').forEach(opt => {
    opt.classList.add('disabled');
    if (opt.dataset.letter === q.answer) {
      opt.classList.add('correct');
    }
  });

  feedback.hidden = false;
  feedback.className = 'feedback incorrect';
  feedback.innerHTML = `<strong>Time's up!</strong> The correct answer is <strong>${q.answer}</strong>. ${q.explanation}`;

  nextBtn.disabled = false;
  nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? 'Finish Session' : 'Next Question';
}

function nextQuestion() {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    showSummary();
  }
}

function showSummary() {
  clearInterval(timerInterval);
  totalTimeTaken = Math.round((Date.now() - startTime) / 1000);
  quizCard.hidden = true;
  summaryCard.hidden = false;

  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);
  document.getElementById('scorePercent').textContent = `${percent}%`;
  document.getElementById('scoreText').textContent =
    `You scored ${score} out of ${total}`;

  const stats = document.getElementById('stats');
  stats.innerHTML = `
    <div class="stat-item"><div class="label">Correct</div><div class="value">${score}</div></div>
    <div class="stat-item"><div class="label">Incorrect</div><div class="value">${total - score}</div></div>
    <div class="stat-item"><div class="label">Accuracy</div><div class="value">${percent}%</div></div>
    <div class="stat-item"><div class="label">Time</div><div class="value">${formatTime(totalTimeTaken)}</div></div>
  `;

  const missed = userAnswers.filter(a => !a.isCorrect);
  const missedList = document.getElementById('missedList');
  if (missed.length === 0) {
    missedList.innerHTML = '<p style="text-align:center;color:var(--correct-text)">Perfect score! Nothing to review.</p>';
  } else {
    missedList.innerHTML = '<h3 style="margin-bottom:0.75rem">Questions to review</h3>' +
      missed.map(m => {
        const q = currentQuestions.find(qq => qq.id === m.id);
        return `<div class="missed-item">
          <strong>Q${m.id}:</strong> ${q.question.substring(0, 80)}${q.question.length > 80 ? '…' : ''}<br>
          Your answer: ${m.selected || 'Timed out'} | Correct: ${m.correct}
        </div>`;
      }).join('');
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function showSessionBar() {
  summaryCard.hidden = true;
  quizCard.hidden = true;
  sessionBar.hidden = false;
}

function handleKeyboard(e) {
  if (quizCard.hidden) return;
  const key = e.key.toUpperCase();
  if (['A', 'B', 'C', 'D', '1', '2', '3', '4'].includes(key) && !answered) {
    const map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    selectOption(map[key] || key);
  }
  if (e.key === 'Enter' && !nextBtn.disabled) {
    nextQuestion();
  }
}

// Initialize dark mode preference
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.setAttribute('data-theme', 'dark');
  darkModeToggle.textContent = '☀️';
}
