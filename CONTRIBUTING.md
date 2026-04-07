# Contributing to Claims Journey Prototype

Thank you for your interest in contributing to the ACKO Claims Journey prototype! This document provides guidelines for contributing to the project.

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML, CSS, and JavaScript
- Git for version control

### Local Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd claims-journey-prototype
   ```

2. Open `index.html` in your browser:
   ```bash
   open index.html
   # or simply double-click the file
   ```

3. Start making changes! No build process is required.

## Code Style Guidelines

### HTML
- Use semantic HTML5 elements
- Maintain proper indentation (2 spaces)
- Use meaningful class names following BEM methodology where applicable
- Add comments for complex sections

### CSS
- Follow the existing design token system in `:root`
- Use CSS custom properties (variables) for consistency
- Maintain the established naming convention for classes
- Keep media queries organized at the end of relevant sections
- Use meaningful comments for complex styles

### JavaScript
- Use modern ES6+ syntax
- Maintain consistent indentation (4 spaces)
- Use descriptive function and variable names
- Add JSDoc comments for complex functions
- Follow the existing state management patterns
- Keep functions focused and single-purpose

## Development Workflow

### Branch Strategy

- `main` - Production-ready code (protected)
- `develop` - Integration branch for ongoing development
- `feature/<feature-name>` - Individual features (e.g., `feature/new-claim-type`)
- `bugfix/<issue-description>` - Bug fixes (e.g., `bugfix/timeline-animation`)
- `hotfix/<urgent-fix>` - Critical production fixes

### Branch Naming Conventions

- Use lowercase with hyphens
- Be descriptive but concise
- Examples:
  - `feature/travel-insurance-content`
  - `bugfix/mobile-carousel-swipe`
  - `enhancement/keyboard-shortcuts`

### Making Changes

1. Create a feature branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and test thoroughly
3. Test on multiple browsers and screen sizes
4. Update documentation if needed

### Content Updates

For changes to `content-schema.js`:
- Follow the existing LOB → Claim Type → Stage → Tab structure
- Maintain the 3-tier fallback system
- Test all affected claim scenarios
- Update related demo controls if needed

## Testing Guidelines

### Manual Testing Checklist

- [ ] Both active and no-claims states work correctly
- [ ] Content carousel navigation (tabs, dots, swipe)
- [ ] Keyboard shortcuts function properly
- [ ] Console API commands work on mobile
- [ ] All accordions expand/collapse correctly
- [ ] Modal interactions work smoothly
- [ ] Responsive design works on mobile devices
- [ ] All animations and transitions are smooth

### Demo Controls

Use these for rapid testing:

**Desktop:**
- `Alt+A` / `Alt+N` - Switch states
- `Alt+1-5` - Change claim stages
- `Alt+Q/W/E/R` - Switch claim contexts
- `Alt+P` - Cycle user policy profiles

**Mobile/Console:**
```javascript
setClaim('auto', 'theft', 'filed')
setUserPolicies(['auto', 'health', 'travel'])
switchToActive()
setStage('survey')
```

## Pull Request Process

1. **Before Submitting:**
   - Ensure your code follows the style guidelines
   - Test your changes thoroughly
   - Update documentation if necessary
   - Rebase your branch on the latest `develop`

2. **PR Template:**
   ```markdown
   ## Description
   Brief description of what this PR does

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Content update
   - [ ] Documentation update
   - [ ] Performance improvement

   ## Testing
   - [ ] Tested on desktop browsers
   - [ ] Tested on mobile devices
   - [ ] All demo controls work
   - [ ] No console errors

   ## Screenshots/Demo
   (If applicable, add screenshots or GIFs)
   ```

3. **Review Process:**
   - All PRs require at least one review
   - Address reviewer feedback promptly
   - Ensure CI checks pass (when implemented)

## Issue Reporting

### Bug Reports
Use the bug report template and include:
- Steps to reproduce
- Expected vs actual behavior
- Browser and device information
- Screenshots or screen recordings

### Feature Requests
- Clearly describe the proposed feature
- Explain the use case and benefits
- Consider implementation complexity
- Reference any design mockups if available

## Content Schema Guidelines

### Adding New LOBs
1. Update `CONTENT_SCHEMA` in `content-schema.js`
2. Add corresponding policy metadata in `INACTIVE_CONTENT_SCHEMA`
3. Update demo controls in `script.js`
4. Test all new content paths

### Adding New Claim Types
1. Follow existing structure in both schemas
2. Ensure fallback content exists
3. Add appropriate icons and styling
4. Test the 3-tier fallback system

## Questions?

- Open an issue for questions about contributing
- Check existing issues and documentation first
- Reach out to the maintainers for architecture questions

Thank you for contributing! 🎉