const CATEGORIES = [
  { id: "sql", label: "SQL & Data Querying", icon: "🗄️", color: "#4A90D9" },
  { id: "clinical_standards", label: "Clinical Data Standards", icon: "📋", color: "#5BAD72" },
  { id: "statistics", label: "Statistics & Biostatistics", icon: "📊", color: "#E07B3F" },
  { id: "regulatory", label: "Regulatory & Compliance", icon: "⚖️", color: "#8E6BBE" },
  { id: "clinical_trials", label: "Clinical Trials & Study Design", icon: "🔬", color: "#D9534F" },
  { id: "ehr_systems", label: "EHR Systems & Data Workflows", icon: "🏥", color: "#20A0A0" },
];

const QUESTIONS = [
  // ─── SQL & Data Querying ──────────────────────────────────────────────────
  {
    category: "sql",
    question: "Which SQL clause filters rows AFTER aggregation?",
    options: ["WHERE", "HAVING", "FILTER", "GROUP BY"],
    answer: 1,
    explanation: "HAVING filters groups produced by GROUP BY, while WHERE filters individual rows before aggregation."
  },
  {
    category: "sql",
    question: "You need every patient from table A even if they have no matching visits in table B. Which JOIN do you use?",
    options: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "CROSS JOIN"],
    answer: 2,
    explanation: "LEFT JOIN returns all rows from the left table (patients) and NULL for unmatched rows in the right table (visits)."
  },
  {
    category: "sql",
    question: "A Common Table Expression (CTE) is defined with which keyword pair?",
    options: ["WITH … AS", "DECLARE … AS", "TEMP … AS", "CREATE VIEW"],
    answer: 0,
    explanation: "CTEs are introduced with the WITH clause: WITH cte_name AS (SELECT …)."
  },
  {
    category: "sql",
    question: "Which window function returns the running total of a column partitioned by patient?",
    options: ["RANK()", "LAG()", "SUM() OVER(PARTITION BY patient_id ORDER BY visit_date)", "COUNT(DISTINCT)"],
    answer: 2,
    explanation: "SUM() with an OVER clause and ORDER BY computes a running (cumulative) sum within each partition."
  },
  {
    category: "sql",
    question: "What does SELECT DISTINCT do?",
    options: ["Returns only NULL rows", "Removes duplicate rows from the result set", "Sorts results alphabetically", "Filters rows by a condition"],
    answer: 1,
    explanation: "DISTINCT eliminates duplicate rows so each unique combination of selected columns appears only once."
  },
  {
    category: "sql",
    question: "Which function returns the previous row's value in a window?",
    options: ["LEAD()", "LAG()", "FIRST_VALUE()", "NTILE()"],
    answer: 1,
    explanation: "LAG() accesses data from a preceding row in the same result set without a self-join."
  },
  {
    category: "sql",
    question: "You want to flag patients whose last visit was more than 365 days ago. Which SQL concept is most useful?",
    options: ["UNION ALL", "Date arithmetic with DATEDIFF / DATE_DIFF", "PIVOT", "FULL OUTER JOIN"],
    answer: 1,
    explanation: "Date arithmetic (e.g., DATEDIFF(day, last_visit, GETDATE()) > 365) computes the elapsed time between two dates."
  },
  {
    category: "sql",
    question: "What is the difference between UNION and UNION ALL?",
    options: [
      "UNION returns all rows; UNION ALL removes duplicates",
      "UNION removes duplicates; UNION ALL keeps all rows including duplicates",
      "They are identical",
      "UNION ALL only works with numeric columns"
    ],
    answer: 1,
    explanation: "UNION deduplicates the combined result set; UNION ALL is faster because it skips that step."
  },
  {
    category: "sql",
    question: "In a clinical database, which index type is best for a low-cardinality column like gender (M/F)?",
    options: ["B-tree index", "Bitmap index", "Full-text index", "Hash index"],
    answer: 1,
    explanation: "Bitmap indexes are efficient for low-cardinality columns because they use bit arrays rather than row pointers."
  },
  {
    category: "sql",
    question: "A subquery in a WHERE clause that returns a list of values is called a(n):",
    options: ["Correlated subquery", "Scalar subquery", "Inline view", "IN-list subquery"],
    answer: 3,
    explanation: "A subquery used with IN (or NOT IN) returns a set of values and is commonly called an IN-list subquery."
  },
  {
    category: "sql",
    question: "What does COALESCE(a, b, c) return?",
    options: ["The sum of a, b, c", "The first non-NULL value among a, b, c", "NULL if any argument is NULL", "The last non-NULL value"],
    answer: 1,
    explanation: "COALESCE returns the first non-NULL expression in the list, making it useful for handling missing clinical data."
  },
  {
    category: "sql",
    question: "Which SQL statement would you use to permanently remove all rows from a table while keeping its structure?",
    options: ["DROP TABLE", "DELETE FROM table (no WHERE)", "TRUNCATE TABLE", "Both B and C"],
    answer: 3,
    explanation: "Both DELETE without WHERE and TRUNCATE remove all rows; TRUNCATE is faster and non-logged in most RDBMS."
  },

  // ─── Clinical Data Standards ──────────────────────────────────────────────
  {
    category: "clinical_standards",
    question: "ICD-10-CM is primarily used for:",
    options: ["Billing and diagnosis coding in the US", "Laboratory result coding", "Drug naming conventions", "Imaging procedure scheduling"],
    answer: 0,
    explanation: "ICD-10-CM (Clinical Modification) is the US standard for diagnosis coding used in billing and epidemiology."
  },
  {
    category: "clinical_standards",
    question: "SNOMED CT is best described as:",
    options: ["A billing code set", "A comprehensive clinical terminology for EHR content", "A US-only drug formulary", "An HL7 message format"],
    answer: 1,
    explanation: "SNOMED CT (Systematized Nomenclature of Medicine Clinical Terms) is a multilingual clinical terminology used globally in EHRs."
  },
  {
    category: "clinical_standards",
    question: "LOINC codes are used to identify:",
    options: ["Diagnoses", "Laboratory tests and clinical observations", "Drug products", "Surgical procedures"],
    answer: 1,
    explanation: "LOINC (Logical Observation Identifiers Names and Codes) standardizes lab and clinical observation names for interoperability."
  },
  {
    category: "clinical_standards",
    question: "HL7 FHIR stands for:",
    options: [
      "Health Level 7 – Fast Information and Records",
      "Health Level 7 – Fast Healthcare Interoperability Resources",
      "Health Linked 7 – Federal Interoperability Requirements",
      "Hospital Level 7 – FHIR Integration Resource"
    ],
    answer: 1,
    explanation: "FHIR (Fast Healthcare Interoperability Resources) is HL7's modern standard for exchanging healthcare information electronically via RESTful APIs."
  },
  {
    category: "clinical_standards",
    question: "RxNorm is a standard maintained by the NLM for:",
    options: ["Clinical diagnoses", "Normalized names for clinical drugs", "Radiology procedure codes", "Nursing care plans"],
    answer: 1,
    explanation: "RxNorm provides normalized names and unique identifiers for clinical drugs, enabling interoperability between pharmacy systems."
  },
  {
    category: "clinical_standards",
    question: "What is the OMOP CDM?",
    options: [
      "A proprietary EHR format used by Epic",
      "An open-source common data model for observational research",
      "A federal mandate for hospital data storage",
      "An imaging data standard"
    ],
    answer: 1,
    explanation: "The OMOP (Observational Medical Outcomes Partnership) CDM standardizes disparate observational data to enable large-scale analytics."
  },
  {
    category: "clinical_standards",
    question: "A C-CDA document is used for:",
    options: ["Billing transactions between payers", "Structured clinical document exchange (e.g., discharge summaries)", "Real-time lab result streaming", "Medical device communication"],
    answer: 1,
    explanation: "Consolidated-CDA (C-CDA) is an HL7 standard for structured clinical documents such as care summaries and discharge notes."
  },
  {
    category: "clinical_standards",
    question: "CPT codes are used to report:",
    options: ["Diagnoses in inpatient settings", "Medical procedures and services for billing", "Drug adverse events", "Patient demographics"],
    answer: 1,
    explanation: "CPT (Current Procedural Terminology) codes, maintained by the AMA, describe medical, surgical, and diagnostic services for billing."
  },
  {
    category: "clinical_standards",
    question: "Which FHIR resource represents a single clinical encounter?",
    options: ["Patient", "Encounter", "Observation", "Condition"],
    answer: 1,
    explanation: "The Encounter FHIR resource captures a healthcare interaction between patient and provider, including visit type and date."
  },
  {
    category: "clinical_standards",
    question: "NDC (National Drug Code) is a unique identifier for:",
    options: ["Physicians", "Drug products in the US market", "Hospital facilities", "Insurance plans"],
    answer: 1,
    explanation: "NDC is a 10-digit identifier assigned by the FDA uniquely identifying each drug product (labeler, product, package)."
  },

  // ─── Statistics & Biostatistics ──────────────────────────────────────────
  {
    category: "statistics",
    question: "A p-value of 0.03 means:",
    options: [
      "There is a 3% chance the alternative hypothesis is true",
      "There is a 3% probability of observing results this extreme if the null hypothesis is true",
      "The effect size is 3%",
      "The study has 97% power"
    ],
    answer: 1,
    explanation: "The p-value is the probability of obtaining a test statistic at least as extreme as observed, assuming H₀ is true."
  },
  {
    category: "statistics",
    question: "Which measure is most appropriate for a skewed clinical variable like hospital LOS?",
    options: ["Mean", "Median", "Mode", "Range"],
    answer: 1,
    explanation: "The median is resistant to outliers and skew, making it preferable for length-of-stay and similar right-skewed distributions."
  },
  {
    category: "statistics",
    question: "Sensitivity measures a test's ability to:",
    options: ["Correctly identify those WITHOUT the disease (true negatives)", "Correctly identify those WITH the disease (true positives)", "Predict treatment outcomes", "Measure drug concentration"],
    answer: 1,
    explanation: "Sensitivity = TP / (TP + FN). A highly sensitive test misses few true positives."
  },
  {
    category: "statistics",
    question: "If a 95% confidence interval for a risk ratio is (0.8 – 1.2), which conclusion is correct?",
    options: [
      "The result is statistically significant at α = 0.05",
      "The result is not statistically significant at α = 0.05",
      "The risk is increased by 20%",
      "The sample size is too small to compute CI"
    ],
    answer: 1,
    explanation: "A CI for a ratio that includes 1.0 indicates no statistically significant difference at the corresponding alpha level."
  },
  {
    category: "statistics",
    question: "Number Needed to Treat (NNT) is calculated as:",
    options: ["Relative risk / 100", "1 / Absolute Risk Reduction", "Odds ratio × baseline risk", "Treatment rate − control rate"],
    answer: 1,
    explanation: "NNT = 1 / ARR. It represents how many patients must be treated for one additional patient to benefit."
  },
  {
    category: "statistics",
    question: "A Kaplan-Meier curve is used to visualize:",
    options: ["Dose-response relationships", "Survival probability over time", "ROC/AUC performance", "Correlation between two biomarkers"],
    answer: 1,
    explanation: "Kaplan-Meier estimators plot time-to-event data (survival, relapse) accounting for censored observations."
  },
  {
    category: "statistics",
    question: "What does the area under the ROC curve (AUC) represent?",
    options: [
      "The sensitivity of a test",
      "The probability that the model ranks a random positive higher than a random negative",
      "The specificity at the optimal threshold",
      "The false positive rate"
    ],
    answer: 1,
    explanation: "AUC = 1.0 is a perfect classifier; AUC = 0.5 is random. It summarizes discriminative ability across all thresholds."
  },
  {
    category: "statistics",
    question: "Cox proportional hazards regression models:",
    options: ["Categorical outcomes with logistic regression", "Time-to-event outcomes with covariates", "Repeated measures ANOVA", "Linear trends in blood pressure"],
    answer: 1,
    explanation: "Cox regression estimates hazard ratios while adjusting for covariates, without assuming a specific baseline hazard distribution."
  },
  {
    category: "statistics",
    question: "Type I error (α) is defined as:",
    options: ["Failing to reject a false null hypothesis", "Rejecting a true null hypothesis", "Underpowered study finding", "Measurement bias"],
    answer: 1,
    explanation: "Type I error is a false positive — concluding an effect exists when it does not. Typically set at α = 0.05."
  },
  {
    category: "statistics",
    question: "Positive Predictive Value (PPV) depends on:",
    options: ["Only the test's sensitivity", "Only the test's specificity", "Both sensitivity/specificity AND the prevalence of the disease", "The sample size alone"],
    answer: 2,
    explanation: "PPV = (Sensitivity × Prevalence) / [(Sensitivity × Prevalence) + (1−Specificity)(1−Prevalence)]. Low prevalence reduces PPV."
  },
  {
    category: "statistics",
    question: "Which statistical test compares means across more than two independent groups?",
    options: ["Paired t-test", "Chi-square test", "One-way ANOVA", "McNemar test"],
    answer: 2,
    explanation: "One-way ANOVA tests whether at least one group mean differs among three or more independent groups."
  },

  // ─── Regulatory & Compliance ──────────────────────────────────────────────
  {
    category: "regulatory",
    question: "Under HIPAA, the Safe Harbor method for de-identification requires removing:",
    options: ["Only name and date of birth", "18 specific patient identifiers including name, dates, geographic data, and more", "Only direct identifiers like SSN", "All dates from the dataset"],
    answer: 1,
    explanation: "HIPAA Safe Harbor requires removal of all 18 identifiers (names, geographic data smaller than state, most dates, phone, SSN, etc.)."
  },
  {
    category: "regulatory",
    question: "21 CFR Part 11 governs:",
    options: [
      "Drug manufacturing quality standards",
      "Electronic records and electronic signatures in FDA-regulated studies",
      "Clinical laboratory certification",
      "Adverse event reporting timelines"
    ],
    answer: 1,
    explanation: "21 CFR Part 11 sets FDA requirements for systems that use electronic records and e-signatures, ensuring auditability and integrity."
  },
  {
    category: "regulatory",
    question: "ICH E6 (R2) is a guideline for:",
    options: ["Statistical analysis of clinical trials", "Good Clinical Practice (GCP)", "Pharmacovigilance reporting", "Electronic common technical document"],
    answer: 1,
    explanation: "ICH E6 (R2) provides an international standard for Good Clinical Practice, protecting trial subjects and ensuring data integrity."
  },
  {
    category: "regulatory",
    question: "A Data Safety Monitoring Board (DSMB) is responsible for:",
    options: [
      "Approving the study protocol",
      "Periodically reviewing unblinded safety and efficacy data to recommend continuation, modification, or stopping",
      "Auditing data entry errors post-study",
      "Issuing the final clinical study report"
    ],
    answer: 1,
    explanation: "The DSMB (or DMC) reviews interim unblinded data to protect participants and the study's scientific integrity."
  },
  {
    category: "regulatory",
    question: "What is a CAPA in a regulated clinical data environment?",
    options: [
      "Computer-Assisted Protocol Amendment",
      "Corrective and Preventive Action to address non-conformance",
      "Clinical Application Programming API",
      "Certified Analyst Performance Assessment"
    ],
    answer: 1,
    explanation: "CAPA is a quality-system process to identify root causes of deviations and implement fixes to prevent recurrence."
  },
  {
    category: "regulatory",
    question: "Which regulation requires healthcare organizations to safeguard electronic protected health information (ePHI)?",
    options: ["HITECH Act – HIPAA Security Rule", "21 CFR Part 820", "ICH E9", "Sarbanes-Oxley Act"],
    answer: 0,
    explanation: "The HIPAA Security Rule (strengthened by HITECH) mandates administrative, physical, and technical safeguards for ePHI."
  },
  {
    category: "regulatory",
    question: "A serious adverse event (SAE) in a clinical trial must typically be reported to the sponsor within:",
    options: ["30 days", "7 calendar days (for fatal/life-threatening events)", "24 hours", "The next quarterly report"],
    answer: 1,
    explanation: "ICH E6 requires expedited reporting of fatal or life-threatening SAEs within 7 days, with a follow-up report within 15 days."
  },
  {
    category: "regulatory",
    question: "In clinical data management, a data validation check that flags an entry outside an expected range is called a:",
    options: ["Query", "Edit check / validation rule", "Audit trail entry", "Protocol deviation"],
    answer: 1,
    explanation: "Edit checks (range, consistency, and logic checks) are programmed into the EDC to automatically flag suspicious values."
  },
  {
    category: "regulatory",
    question: "The FDA's Bioresearch Monitoring (BIMO) program inspects:",
    options: ["Drug manufacturing facilities only", "Clinical investigators, sponsors, IRBs, and CROs", "Hospital billing departments", "Health insurance actuarial models"],
    answer: 1,
    explanation: "BIMO conducts surveillance and compliance inspections of key stakeholders in clinical research to ensure data integrity."
  },
  {
    category: "regulatory",
    question: "GDPR (General Data Protection Regulation) applies to clinical data when:",
    options: [
      "Data is stored in the US",
      "Personal data of EU residents is processed, regardless of where the processor is located",
      "Only pharmaceutical companies process the data",
      "Studies are funded by EU governments"
    ],
    answer: 1,
    explanation: "GDPR applies to any processing of EU residents' personal data, imposing rights (access, erasure) and breach notification requirements."
  },

  // ─── Clinical Trials & Study Design ──────────────────────────────────────
  {
    category: "clinical_trials",
    question: "Phase I clinical trials primarily assess:",
    options: ["Efficacy in a large population", "Safety, tolerability, and pharmacokinetics in a small group", "Long-term post-market surveillance", "Comparative effectiveness vs. standard of care"],
    answer: 1,
    explanation: "Phase I trials (20–80 subjects) focus on dose-finding, safety, and PK/PD; efficacy is not the primary endpoint."
  },
  {
    category: "clinical_trials",
    question: "Randomization in a clinical trial is used to:",
    options: [
      "Ensure all participants receive the experimental treatment",
      "Balance known and unknown confounders between treatment groups",
      "Increase the sample size",
      "Blind the investigators to treatment assignment"
    ],
    answer: 1,
    explanation: "Randomization distributes both measured and unmeasured baseline characteristics equally across arms, enabling causal inference."
  },
  {
    category: "clinical_trials",
    question: "Intention-to-Treat (ITT) analysis includes:",
    options: [
      "Only participants who completed the study per protocol",
      "All randomized participants in the group they were assigned, regardless of adherence",
      "Only participants with no protocol deviations",
      "A subset chosen by the investigator post-hoc"
    ],
    answer: 1,
    explanation: "ITT preserves the benefits of randomization and gives a conservative, real-world estimate of treatment effect."
  },
  {
    category: "clinical_trials",
    question: "A double-blind trial means:",
    options: [
      "Neither the participant nor the investigator knows treatment assignment",
      "Only the participant is blinded",
      "Only the statistician is blinded",
      "Data is entered twice for verification"
    ],
    answer: 0,
    explanation: "Double-blinding prevents both participant and investigator expectation bias from influencing outcomes and assessments."
  },
  {
    category: "clinical_trials",
    question: "What is a surrogate endpoint?",
    options: [
      "The primary endpoint pre-specified in the protocol",
      "A biomarker believed to predict clinical benefit used in place of a direct clinical outcome",
      "An endpoint added after unblinding",
      "A patient-reported outcome measure"
    ],
    answer: 1,
    explanation: "Surrogate endpoints (e.g., HbA1c, tumor size) accelerate trials but must be validated as predictors of clinical outcomes."
  },
  {
    category: "clinical_trials",
    question: "An adaptive clinical trial design allows:",
    options: [
      "Changing the primary endpoint after unblinding",
      "Pre-specified modifications to the trial (e.g., sample size, dose) based on interim data",
      "Enrollment of any patient regardless of inclusion criteria",
      "Removing randomization mid-study"
    ],
    answer: 1,
    explanation: "Adaptive designs pre-specify rules for modifications, improving efficiency while maintaining statistical validity and type I error control."
  },
  {
    category: "clinical_trials",
    question: "Stratified randomization ensures:",
    options: [
      "Equal sample sizes across all sites",
      "Balance of key prognostic factors (e.g., age, disease severity) across treatment arms",
      "Blinding of treatment assignments",
      "Sequential enrollment of all participants"
    ],
    answer: 1,
    explanation: "Stratification blocks randomization within subgroups defined by prognostic factors to prevent chance imbalance."
  },
  {
    category: "clinical_trials",
    question: "The per-protocol (PP) analysis population includes:",
    options: [
      "All randomized patients",
      "Only patients who adhered to the protocol without major deviations",
      "All screened patients including screen failures",
      "Patients who discontinued early"
    ],
    answer: 1,
    explanation: "PP analysis assesses efficacy under ideal adherence conditions but can introduce selection bias if non-adherence is differential."
  },
  {
    category: "clinical_trials",
    question: "What does a hazard ratio (HR) of 0.65 with 95% CI (0.50–0.85) mean in a survival analysis?",
    options: [
      "The treatment group had 35% longer survival time",
      "The treated group has a 35% lower instantaneous risk of the event vs. control, statistically significant",
      "65% of treated patients survived",
      "The result is not statistically significant"
    ],
    answer: 1,
    explanation: "HR < 1 indicates reduced hazard in the treatment group; CI excluding 1.0 confirms statistical significance at α = 0.05."
  },
  {
    category: "clinical_trials",
    question: "Which study design provides the highest level of evidence for a treatment effect?",
    options: ["Case series", "Cohort study", "Randomized controlled trial (RCT)", "Cross-sectional survey"],
    answer: 2,
    explanation: "RCTs with randomization and blinding minimize confounding and bias, sitting at the top of the evidence hierarchy for interventions."
  },
  {
    category: "clinical_trials",
    question: "In a crossover trial, each participant receives:",
    options: [
      "Only the experimental treatment",
      "Both treatments in sequence with a washout period between them",
      "A placebo for the full trial duration",
      "Treatment based on their disease severity"
    ],
    answer: 1,
    explanation: "Crossover designs use each participant as their own control, increasing power but requiring a washout period to prevent carryover effects."
  },

  // ─── EHR Systems & Data Workflows ────────────────────────────────────────
  {
    category: "ehr_systems",
    question: "Which EHR vendor has the largest market share in US hospitals?",
    options: ["Allscripts", "Meditech", "Epic", "Cerner (Oracle Health)"],
    answer: 2,
    explanation: "Epic holds the largest share of US hospital EHR market, widely used in large academic medical centers and health systems."
  },
  {
    category: "ehr_systems",
    question: "In an ETL pipeline for a clinical data warehouse, the 'T' stands for:",
    options: ["Testing", "Transfer", "Transform", "Tracking"],
    answer: 2,
    explanation: "ETL = Extract, Transform, Load. The Transform step cleanses, standardizes, and maps source data to the target schema."
  },
  {
    category: "ehr_systems",
    question: "A clinical data warehouse (CDW) differs from an operational EHR database primarily because:",
    options: [
      "CDWs are used for real-time clinical decision support",
      "CDWs are optimized for analytical queries and reporting, not real-time transactions",
      "CDWs store only lab data",
      "CDWs require direct patient consent for every query"
    ],
    answer: 1,
    explanation: "CDWs use OLAP-oriented schemas (star/snowflake) optimized for complex analytical workloads, unlike OLTP EHR databases."
  },
  {
    category: "ehr_systems",
    question: "What is a master patient index (MPI)?",
    options: [
      "A list of active medications for each patient",
      "A database that uniquely identifies patients across multiple systems or facilities",
      "An insurance eligibility verification system",
      "A scheduling module within the EHR"
    ],
    answer: 1,
    explanation: "The MPI assigns a unique enterprise identifier to each patient, resolving duplicate records across disparate source systems."
  },
  {
    category: "ehr_systems",
    question: "Which interface engine standard is most commonly used to connect hospital systems for real-time data exchange?",
    options: ["DICOM", "HL7 v2 messages (ADT, ORU, ORM)", "SNOMED CT", "ICD-10"],
    answer: 1,
    explanation: "HL7 v2 (e.g., ADT for admissions, ORU for lab results) remains the dominant format for real-time inter-system messaging in hospitals."
  },
  {
    category: "ehr_systems",
    question: "DICOM is a standard specifically for:",
    options: [
      "Electronic prescribing",
      "Medical imaging data storage and communication",
      "Patient insurance claims",
      "Nursing care documentation"
    ],
    answer: 1,
    explanation: "DICOM (Digital Imaging and Communications in Medicine) defines formats for medical images (X-ray, MRI, CT) and their transmission."
  },
  {
    category: "ehr_systems",
    question: "An EHR audit trail must capture:",
    options: [
      "Only additions to the medical record",
      "Who accessed or modified a record, what was changed, and when",
      "Billing codes for all encounters",
      "Insurance adjudication outcomes"
    ],
    answer: 1,
    explanation: "Audit trails (required by HIPAA and 21 CFR Part 11) log user ID, timestamp, and nature of each access or modification."
  },
  {
    category: "ehr_systems",
    question: "What is the purpose of a data dictionary in a clinical data project?",
    options: [
      "Translating clinical notes from one language to another",
      "Documenting variable names, definitions, formats, allowed values, and coding systems",
      "Storing encrypted patient passwords",
      "Scheduling data backups"
    ],
    answer: 1,
    explanation: "A data dictionary is the authoritative reference for dataset structure, ensuring analysts and developers interpret variables consistently."
  },
  {
    category: "ehr_systems",
    question: "Record linkage (patient matching) without a common identifier is called:",
    options: ["Deterministic matching", "Probabilistic matching", "Exact key joining", "Hash matching"],
    answer: 1,
    explanation: "Probabilistic matching scores agreement across multiple fields (name, DOB, zip) using algorithms like Fellegi-Sunter when no unique key exists."
  },
  {
    category: "ehr_systems",
    question: "Which term describes the practice of using a patient's own past data as their control in observational studies?",
    options: ["Parallel cohort design", "Self-controlled case series (SCCS)", "Nested case-control", "Propensity score matching"],
    answer: 1,
    explanation: "SCCS uses only cases and compares exposed vs. unexposed time windows within the same individual, controlling for time-invariant confounders."
  },
];
