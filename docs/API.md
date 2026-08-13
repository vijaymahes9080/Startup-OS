# 📡 Startup OS — REST API Reference

All API requests are prefixed with `/api`. When running locally, base URL is `http://localhost:4000/api`.

---

## 🔐 Auth Endpoints

### `POST /api/auth/login`
Logs in a founder and returns JWT bearer token.

**Request Body**:
```json
{
  "email": "founder@startup.com",
  "password": "password123"
}
```

---

## 🤖 AI Agent Endpoints

### `PUT /api/startups/:id/idea`
Validates a startup idea pitch using `IdeaAgent`.

**Request Body**:
```json
{
  "idea": "An AI platform for rural healthcare diagnosis..."
}
```

**Response**:
```json
{
  "ideaScore": 82,
  "uniquenessScore": 78,
  "feasibilityScore": 85,
  "businessPotential": 83,
  "missingEvidence": [
    "Doctor adoption willingness",
    "Internet connectivity bandwidth constraints"
  ],
  "problem": "Rural clinics lack specialist diagnostic access",
  "marketSizeEstimate": "$12B Global Rural Telehealth TAM",
  "targetCustomers": ["Rural clinic managers", "Community health workers"],
  "painPoints": ["Long travel times for specialists"],
  "existingSolutions": ["Manual referrals to district hospitals"],
  "risks": ["Regulatory medical device compliance"],
  "validationExperiments": ["Deploy 5-clinic pilot test"]
}
```

---

### `POST /api/startups/:id/deck`
Generates a 12-slide investor pitch deck using `PitchDeckAgent`.

**Request Body**:
```json
{
  "startupName": "HealthAI",
  "idea": "Telemedicine co-pilot for rural clinics",
  "targetMarket": "Rural Healthcare SaaS"
}
```

---

### `POST /api/startups/:id/pitch-email`
Generates cold outreach email sequence using `PitchEmailAgent`.

**Request Body**:
```json
{
  "startupName": "HealthAI",
  "idea": "Telemedicine co-pilot for rural clinics",
  "tone": "conversational"
}
```

---

### `POST /api/startups/:id/market`
Generates TAM/SAM/SOM market estimation using `MarketResearchAgent`.

---

### `GET /api/startups/:id/health`
Calculates 7-vector Startup Health Score and Next Best Action using `IntelligenceAgent`.

---

### `GET /api/startups/:id/health/history`
Returns last 10 historical health score snapshots for trend visualization.
