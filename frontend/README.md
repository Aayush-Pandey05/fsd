# NBA Accreditation Document Automation - Class Components Version

This is a React class components version of the NBA Accreditation Document Automation tool. All components are consolidated into a single App.jsx file for simplicity, using React class components instead of hooks.

## Features

- **Institutional Information Form**: Collect institute, department, and program details
- **Faculty Management**: Dynamically add/remove faculty members with their details
- **Report Generation**: Generate formatted NBA accreditation reports in a new window
- **Print Support**: Automatically opens print dialog for easy document printing

## React Class Components Structure

### All Components in App.jsx:

- **App**: Main application container with header
- **NBAForm**: Main form component handling all form logic with class component state
- **FacultyEntry**: Reusable component for individual faculty member entries

### React Class Features Used:

- **this.state**: For managing component state instead of useState hooks
- **this.setState()**: For updating component state
- **Class methods**: Event handlers as class methods with arrow functions
- **Constructor**: For initializing component state

## Key React Class Component Features:

1. **State Management**:

   - Form data managed with `this.state`
   - Faculty list as dynamic array in state
   - Controlled components for all form inputs

2. **Component Composition**:

   - All components in single file for simplicity
   - Props passing for data flow between components
   - Event callback functions for child-to-parent communication

3. **Event Handling**:

   - Arrow function methods to maintain `this` context
   - Form submission with validation
   - Dynamic add/remove faculty functionality

4. **Lifecycle Methods**:
   - Constructor for state initialization
   - Class methods for all functionality

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5174/`

## Building for Production

```bash
npm run build
```

## Class Components vs Hooks Comparison

| Aspect               | Hooks Version            | Class Components Version             |
| -------------------- | ------------------------ | ------------------------------------ |
| State Management     | useState hook            | this.state and this.setState()       |
| Component Definition | Function components      | Class components extending Component |
| Event Handlers       | Function declarations    | Class methods with arrow functions   |
| Lifecycle            | useEffect hook           | Constructor and lifecycle methods    |
| File Structure       | Multiple component files | Single App.jsx file                  |
| Syntax               | Modern functional        | Traditional class-based              |

## Functionality Preserved

- ✅ Same visual appearance and styling
- ✅ Dynamic faculty member addition/removal
- ✅ Form validation
- ✅ Report generation in new window
- ✅ Print dialog functionality
- ✅ All original features working identically

The class components version provides the same functionality as the hooks version but uses traditional React class component patterns, all consolidated into a single App.jsx file for easier management.
