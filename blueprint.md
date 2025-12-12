# Project Overview

This project is a web-based Python code editor that allows users to write and execute Python code in their browser. Each user has their own isolated environment to run their code.

## Implemented Features

*   **Web-based Python Editor:** A homepage where users can write and execute Python code.
*   **API for Code Execution:** An API route (`/api/run-python`) that executes Python code on the server.
*   **Basic UI:** A simple and clean user interface for the code editor and output.

## Current Plan

### Feature: Debugger

*   **Objective:** Add a debugging feature to the Python code editor.
*   **Steps:**
    1.  Update the `blueprint.md` file to reflect the new plan.
    2.  Modify the homepage (`pages/index.js`) to include:
        *   A "Debug" button next to the "Run Code" button.
        *   A function to handle the debug button click, which will call a new API endpoint for debugging.
        *   The output area will display the console output or the debugger output.
    3.  Create a new API route (`pages/api/debug-python.js`) to handle code debugging.
        *   The API will receive Python code from the frontend.
        *   It will write the code to a temporary file.
        *   It will use the `trace` module in Python to execute the code and generate a trace of the execution.
        *   It will return the trace output to the frontend.
    4.  Install and integrate the CodeMirror editor for a better user experience (deferred to a later step).
