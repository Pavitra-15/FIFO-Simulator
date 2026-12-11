# FIFO Page Replacement Simulator

An interactive web-based simulation of the **First-In, First-Out (FIFO) Page Replacement Algorithm**, developed using HTML, CSS, and JavaScript as part of the Operating Systems Laboratory (Part B).

## 📌 About the Project

FIFO (First-In, First-Out) is a page replacement algorithm used in Operating Systems for memory management.

When a page fault occurs and all memory frames are occupied, FIFO replaces the page that entered memory first.

This project provides a visual and interactive way to understand how FIFO works through step-by-step execution.

## 🎯 Objectives

- Understand the FIFO Page Replacement Algorithm.
- Visualize memory frame allocation.
- Identify page hits and page faults.
- Demonstrate page replacement step by step.
- Calculate total page faults, page hits, and fault ratio.

## ✨ Features

- **Custom Input:** Enter your own page reference string.
- **Frame Configuration:** Select the number of memory frames.
- **Step-by-Step Simulation:** Execute the algorithm one step at a time.
- **Memory Visualization:** View pages stored in memory frames.
- **Page Hit Detection:** Identify when a requested page is already present.
- **Page Fault Detection:** Identify when a requested page is missing.
- **Page Replacement:** Automatically replace the oldest page using FIFO.
- **Navigation Controls:** Move forward and backward through execution.
- **Simulation Results:** Display total requests, hits, faults, and page fault ratio.
- **Execution History:** View the results of each page request.

## 🛠️ Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – FIFO algorithm implementation and interactive simulation.

## 📂 Project Structure

```text
FIFO-Page-Replacement/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How to Run the Project

1. Clone this repository:

```bash
git clone https://github.com/YOUR-USERNAME/FIFO-Page-Replacement.git
```

2. Open the project folder in Visual Studio Code.

3. Make sure all three files are in the same folder.

4. Install the Live Server extension in VS Code.

5. Right-click `index.html`.

6. Select **Open with Live Server**.

7. The FIFO Page Replacement Simulator will open in your browser.

## 🧮 Sample Input

**Page Reference String:**

```text
7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2
```

**Number of Frames:**

```text
3
```

### Expected Output

| Metric | Result |
|---|---:|
| Total Page Requests | 13 |
| Page Hits | 3 |
| Page Faults | 10 |
| Page Fault Ratio | 76.92% |

## 🔄 Working of FIFO Algorithm

1. Initially, all memory frames are empty.
2. Read the next page from the reference string.
3. Check whether the page is already present in memory.
4. If present, count it as a page hit.
5. If absent, count it as a page fault.
6. If an empty frame is available, insert the page.
7. If all frames are full, replace the oldest page.
8. Repeat until all page requests are processed.
9. Display the final simulation results.

## 📊 Page Fault Ratio

The page fault ratio is calculated using:

```text
Page Fault Ratio = (Total Page Faults / Total Page Requests) × 100
```

## 🎓 Learning Outcomes
