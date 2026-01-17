export class Step5Refactoring {
  constructor() {
    this.id = "step5";
    this.name = "Refactoring & Quality Control";
    this.description = "Code review, optimization, dan perbaikan kualitas kode";
  }

  generatePrompt(config, previousResults) {
    return `**INSTRUKSI STEP 5: REFACTORING & QUALITY CONTROL**

Sekarang, analisa dan perbaiki seluruh kode aplikasi "${config.projectName}" yang telah dibuat.

## 1. CODE REVIEW & DRY PRINCIPLE

**Analisa:**
- Cari kode yang berulang (tidak DRY - Don't Repeat Yourself)
- Identifikasi logic yang bisa di-extract menjadi utility functions
- Cari patterns yang bisa dijadikan reusable components/modules

**Refactor:**
\`\`\`
- Extract duplicate code menjadi functions/methods
- Buat utility modules untuk common operations
- Consolidate similar components
- Implement inheritance untuk shared behavior
\`\`\`

**Contoh yang harus dicek:**
- Duplicate validation logic → Extract ke validation utils
- Repeated API calls → Create API service layer
- Similar UI components → Create base component
- Copy-paste code blocks → Extract ke functions

## 2. SECURITY AUDIT

**A. Authentication & Authorization:**
\`\`\`
✓ JWT Secret menggunakan strong random string (min 32 chars)
✓ Password hashing menggunakan bcrypt/argon2 (cost factor >= 10)
✓ Token expiration time reasonable (access: 15m, refresh: 7d)
✓ Refresh token rotation implemented
✓ Token blacklist/revocation mechanism
✓ RBAC properly implemented di semua endpoints
\`\`\`

**B. Input Validation & Sanitization:**
\`\`\`
✓ Semua user input divalidasi (backend & frontend)
✓ SQL Injection prevention (use parameterized queries/ORM)
✓ XSS prevention (sanitize HTML input)
✓ CSRF protection (tokens untuk state-changing operations)
✓ File upload validation (type, size, content)
\`\`\`

**C. Security Headers & Configuration:**
\`\`\`
✓ Helmet.js configured (Content Security Policy, etc.)
✓ CORS properly configured (tidak allow all origins di production)
✓ Rate limiting implemented (prevent brute force)
✓ HTTPS enforced di production
✓ Sensitive data tidak di-log
✓ Environment variables untuk secrets (tidak hardcode)
\`\`\`

**D. Database Security:**
\`\`\`
✓ Database credentials di environment variables
✓ Least privilege principle (database user permissions)
✓ Prepared statements/parameterized queries
✓ No sensitive data in error messages
\`\`\`

**E. Dependency Security:**
\`\`\`
✓ Run: npm audit (fix vulnerabilities)
✓ Update dependencies ke versi stable terbaru
✓ Remove unused dependencies
\`\`\`

## 3. PERFORMANCE OPTIMIZATION

**A. Backend:**
\`\`\`
- Database query optimization:
  ✓ Add indexes untuk frequently queried columns
  ✓ Use pagination untuk large datasets
  ✓ Implement caching (Redis) untuk data yang sering diakses
  ✓ Lazy loading untuk relationships
  ✓ Avoid N+1 query problems
  
- API optimization:
  ✓ Response compression (gzip)
  ✓ Implement API caching headers
  ✓ Optimize payload size (only send needed fields)
  ✓ Batch operations where possible
\`\`\`

**B. Frontend:**
\`\`\`
- Code splitting & lazy loading
- Image optimization (compress, lazy load, responsive images)
- Minimize bundle size (tree shaking, remove unused code)
- Implement virtual scrolling untuk long lists
- Debounce/throttle expensive operations
- Optimize re-renders (React.memo, useMemo, useCallback)
\`\`\`

**C. Memory Leaks:**
\`\`\`
- Check for event listeners yang tidak di-cleanup
- Database connections properly closed
- Timers/intervals cleared
- File handles closed
- WebSocket connections managed
\`\`\`

## 4. CODE QUALITY & STANDARDS

**A. Naming Conventions:**
\`\`\`
Backend (Node.js):
- Variables & Functions: camelCase (getUserById, isValid)
- Classes: PascalCase (UserController, AuthService)
- Constants: UPPER_SNAKE_CASE (MAX_LOGIN_ATTEMPTS)
- Files: kebab-case (user-controller.js) atau PascalCase (UserController.js)

Frontend:
- Components: PascalCase (UserCard, LoginForm)
- Functions: camelCase (handleSubmit, fetchUsers)
- CSS classes: kebab-case (user-card, btn-primary)
\`\`\`

**B. Code Organization:**
\`\`\`
✓ One responsibility per function/class
✓ Functions tidak lebih dari 50 lines (ideally < 20)
✓ Files tidak lebih dari 300 lines
✓ Proper separation of concerns
✓ Consistent file structure
\`\`\`

**C. Error Handling:**
\`\`\`
✓ Try-catch blocks untuk async operations
✓ Proper error messages (user-friendly di frontend, detailed di backend logs)
✓ Error logging (Winston, Morgan, atau similar)
✓ Graceful degradation
✓ No silent failures
\`\`\`

**D. Comments & Documentation:**
\`\`\`
✓ JSDoc comments untuk functions/classes
✓ Explain WHY, not WHAT (code should be self-explanatory)
✓ Document complex business logic
✓ TODO comments untuk future improvements
✓ Remove commented-out code
\`\`\`

## 5. TESTING CONSIDERATIONS

**Identifikasi area yang perlu testing:**
\`\`\`
- Critical business logic
- Authentication & authorization flows
- Payment processing (if any)
- Data validation
- Edge cases & error scenarios
\`\`\`

**Suggest testing strategy:**
\`\`\`
- Unit tests untuk utility functions & services
- Integration tests untuk API endpoints
- E2E tests untuk critical user flows
\`\`\`

## 6. ACCESSIBILITY (A11Y)

\`\`\`
✓ Semantic HTML elements
✓ ARIA labels untuk interactive elements
✓ Keyboard navigation support
✓ Focus indicators visible
✓ Color contrast ratios (WCAG AA minimum)
✓ Alt text untuk images
✓ Form labels properly associated
\`\`\`

---

**OUTPUT YANG DIHARAPKAN:**

1. **Refactoring Report:**
   - List kode yang di-refactor
   - Alasan refactoring
   - Before & after comparison

2. **Security Audit Report:**
   - Vulnerabilities yang ditemukan
   - Severity level (Critical, High, Medium, Low)
   - Fixes yang diimplementasikan

3. **Performance Improvements:**
   - Optimizations yang dilakukan
   - Expected impact

4. **Code Quality Improvements:**
   - Standards yang diterapkan
   - Naming conventions yang diperbaiki
   - Documentation yang ditambahkan

Berikan analisa yang mendetail dan actionable recommendations.`;
  }
}
