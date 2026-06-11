# Software requirement specification document for
# Planet Leaf Analyzer project
**Waseem Amir**
**Supervised by:** Dr. [Supervisor Name]

---

## 1 Introduction

### 1.1 Purpose of this document
The purpose of this Software requirements specification is to describe the main features and goals of the Planet Leaf Analyzer Web Application in a clear and organized way. This document explains how the system works, what functions it provides, and how each part helps create a secure, easy to use, and reliable platform for both farmers and agricultural stakeholders. The aim of the application is to modernize agricultural disease management by offering an AI-powered online system that improves diagnostic accuracy and makes daily farming operations more efficient. Through this platform, users can upload images of plant leaves to identify diseases smoothly, while agricultural experts and administrators can handle diagnostic data, treatments, and administrative tasks with greater accuracy. The system is designed to support different types of users, from normal farmers to professional agronomists, ensuring that all processes from image scanning to treatment recommendation are streamlined and well organized. This helps reduce crop loss, save time, and provide a more effective digital solution for managing plant health.

### 1.2 Scope of this document
The scope of this document is to describe all the requirements, features, and boundaries of the Planet Leaf Analyzer web application in a detailed and organized way. It covers what the system should do and how users will interact with it and the limits of its functions. The document focuses on the main parts of the platform including user management, image uploading, AI disease inference, treatment retrieval, and administrative operations. It also explains the roles of different users, such as farmers, agricultural experts, and system administrators, and how each one uses the system. The scope includes both functional requirements, which describe the actions the system must perform, and non-functional requirements, which outline the performance, security, and usability standards the system must meet. Everything outside these defined features is considered beyond the scope. The goal is to provide a clear understanding of what the final system should include and how it should operate.

### 1.3 Overview
The Planet Leaf Analyzer web application provides a range of essential features that support both farmers and agricultural staff. For farmers, the system allows easy registration, uploading of leaf images, rapid AI diagnosis, and real-time tracking of their scan history. It also offers agriculture-related functions such as receiving detailed treatment plans, alerts about crop management, and getting personalized preventive recommendations. For administrators and experts, the platform includes advanced tools for managing treatment databases, updating AI models, adjusting diagnostic parameters, and viewing detailed usage reports. Overall, the system gives all users a modern, efficient, and reliable experience for performing daily agricultural diagnostics.

### 1.4 Business Context
The Planet Leaf Analyzer web application is designed to support strong agricultural growth by combining modern AI services with efficient farming operations. Through features like instant AI diagnosis, comprehensive treatment plans, and real-time history tracking, the system helps attract more farmers and encourages them to adopt smart farming. Tools such as personalized crop recommendations and historical data analysis increase the overall crop yield value, while early disease detection and improved treatment management help reduce overall farming costs and pesticide waste. By automating the diagnostic tasks, the platform lowers operational expenses and improves workflow efficiency for agricultural cooperatives. These combined benefits lead to steady yield growth, higher farmer satisfaction, and a more competitive agricultural sector.

---

## 2 General Description

### 2.1 Product Functions
The system is designed to manage all major operations of an online AI diagnostic tool through simple and efficient processes. It supports three main areas of functionality: user administration, AI diagnostic operations, and treatment management for administrators. The platform offers several high-level capabilities, including image processing, ONNX model inference, scan history tracking, and treatment plan generation. Together, these functions ensure smooth handling of agricultural activities, from managing disease information and tracking field health levels to helping farmers find immediate solutions, save crops, and receive professional agricultural advice when needed.

### 2.2 Similar System Information
The Planet Leaf Analyzer Web Application is designed as a stand-alone system that performs all its core functions without depending on any external software or larger platforms. It includes its own features for user management, AI inference (using ONNX runtime), treatment tracking, and administrative operations. Since the system is not intended to be part of a bigger product, there is no required integration or shared functionality with other external enterprise agricultural systems. All processes are managed internally, making the application fully independent and self-contained.

### 2.3 User Characteristics
The users of the Planet Leaf Analyzer web application come from different backgrounds and have varying levels of experience with technology and the agricultural domain. Regular farmers are expected to have basic smartphone and internet skills, allowing them to take photos, upload images, read treatments, and track scan history without difficulty. Agricultural experts and administrative staff have a higher level of familiarity with crop pathology and are expected to understand tasks related to treatment management, model accuracy review, and database updates. System administrators are expected to have strong technical knowledge, including experience with web-based systems, AI model deployment, data management, and general troubleshooting. Overall, the system is designed to be simple enough for everyday farmers while still providing advanced tools for professional staff.

### 2.4 User Problem Statement
Users currently face several challenges when interacting with traditional agricultural extension services. Farmers often experience long waiting times for experts to visit the field, limited access to professional agronomists, and difficulty accessing reliable treatment advice. They may also struggle to track past diseases, verify crop issues early, or find alternatives when standard pesticides are unavailable. Agricultural administrators face problems such as tracking regional disease outbreaks manually, inaccurate reporting, slow response times, and a lack of automated tools for managing farmer requests. These issues create delays, increase crop losses, and reduce overall farming efficiency. The Planet Leaf Analyzer web application aims to solve these problems by providing a fast, organized, and digital AI-driven alternative.

### 2.5 User Objectives
Users expect the system to provide a simple, reliable, and efficient way to access crop diagnostic services online. Farmers want to upload leaf images easily, select crop types, check disease status, receive accurate treatments, and track their scans in real time. They also prefer personalized suggestions and quick access to preventive measures when needed. Agricultural experts and administrators aim for tools that help them manage treatment data accurately, update disease details, process user feedback quickly, generate regional outbreak reports, and communicate with farmers more effectively. Overall, users want a system that reduces effort, saves time, and improves diagnostic accuracy while supporting both farmer needs and agricultural goals.

### 2.6 General Constraints
The design and development of the Planet Leaf Analyzer Web Application must comply with the regulatory and legal requirements governing the agricultural and digital sectors in Egypt. This includes adherence to the Ministry of Agriculture guidelines for pesticide recommendations and crop treatments. All digital transactions and data storage must ensure secure processing to meet national Cybersecurity and Data Protection standards. The platform must also support accurate record-keeping for auditing and reporting purposes, including user data, scan timestamps, and AI prediction logs. Additionally, integration with any external AI or cloud hosting services must comply with relevant technical regulations. These constraints ensure the system remains lawful, secure, and reliable while serving both farmers and administrators effectively.

---

## 3 Functional Requirements

This section lists the functional requirements in ranked order. Functional requirements describe the possible effects of a software system, in other words, what the system must accomplish. Each functional requirement is specified in the format below:

### Table 1: User Registration
| | |
| :--- | :--- |
| **Function Name** | User Registration |
| **Requirement identifier** | FR-01 |
| **Requirement Pattern Description** | The User Shall be able to register as a Farmer/User; by creating a new account through the Planet Leaf Analyzer website, the User shall be asked to Enter the following Personal information:<br>• First name and last name<br>• Phone number<br>• Email address<br>• Farm Location/Governorate |
| **Requirement Pattern** | Access Control: User Registration |
| **Critically** | Essential for account creation, secure access, and personalized scan history. |
| **Technical issues** | Data validation, duplicate account prevention, password hashing. |
| **Cost and schedule** | Low |
| **Risks** | Invalid or incomplete user data. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User does not have an existing account. |
| **Post-Condition** | User account is created and stored in the system database. |

### Table 2: User Authentication
| | |
| :--- | :--- |
| **Function Name** | User Authentication |
| **Requirement identifier** | FR-02 |
| **Requirement Pattern Description** | The system shall authorize users based on their assigned roles, ensuring that each user can access only the functions permitted for their role. Different roles such as farmer, agricultural expert, and admin may have different access mechanisms. Farmers shall not be able to access administrator functions. |
| **Requirement Pattern** | Access Control: User Authentication |
| **Critically** | Essential for verifying user identity, securing access, and enabling history tracking using JWT. |
| **Technical issues** | Session management, JWT token security. |
| **Cost and schedule** | Low to moderate |
| **Risks** | Unauthorized access if authentication fails. |
| **Dependencies with other requirements** | FR-01 User Registration. |
| **Pre-Condition** | User account exists and is activated. |
| **Post-Condition** | Secure user session is established. |

### Table 3: User Authorization
| | |
| :--- | :--- |
| **Function Name** | User Authorization |
| **Requirement identifier** | FR-03 |
| **Requirement Pattern Description** | It shall not be possible for any user to access system functions unless the system has verified that the user is authorized based on their assigned role. This prevents users from bypassing role-based controls to perform actions like editing treatment databases or viewing system logs. |
| **Requirement Pattern** | Access Control: User Authorization |
| **Critically** | Essential for controlling access and protecting sensitive administrative data. |
| **Technical issues** | Role validation middleware logic. |
| **Cost and schedule** | Low |
| **Risks** | Excessive privilege assignment. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User is authenticated. |
| **Post-Condition** | Authorized functions are accessible based on role. |

### Table 4: Image Upload and Pre-processing
| | |
| :--- | :--- |
| **Function Name** | Leaf Image Upload |
| **Requirement identifier** | FR-04 |
| **Requirement Pattern Description** | There shall be a function that allows a user to upload an image of a plant leaf. The system must accept standard image formats (JPEG, PNG), resize them appropriately using image processing libraries (e.g., Sharp), and prepare the image tensor for AI inference. |
| **Requirement Pattern** | User Function / Data Processing |
| **Critically** | Essential for enabling the core diagnostic capability. |
| **Technical issues** | Handling large file uploads, memory optimization during image resizing. |
| **Cost and schedule** | Moderate |
| **Risks** | Server overload due to excessively large files. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User is authenticated and selects a valid image file. |
| **Post-Condition** | Image is processed and ready for the AI model. |

### Table 5: AI Disease Classification (ONNX)
| | |
| :--- | :--- |
| **Function Name** | AI Model Inference |
| **Requirement identifier** | FR-05 |
| **Requirement Pattern Description** | The system shall execute an ONNX machine learning model corresponding to the selected plant species (Rice, Guava, Mango, Citrus, Tomato) on the uploaded image. It must return a predicted disease class and a confidence percentage. |
| **Requirement Pattern** | Core Computational Function |
| **Critically** | Highly Essential; this is the primary value proposition of the system. |
| **Technical issues** | Efficient loading and unloading of ONNX models in Node.js memory. |
| **Cost and schedule** | High |
| **Risks** | Model execution failure or high latency. |
| **Dependencies with other requirements** | FR-04 Image Upload and Pre-processing. |
| **Pre-Condition** | Image is successfully pre-processed. |
| **Post-Condition** | System generates a disease prediction and confidence score. |

### Table 6: Treatment Plan Generation
| | |
| :--- | :--- |
| **Function Name** | Treatment Plan Generation |
| **Requirement identifier** | FR-06 |
| **Requirement Pattern Description** | Upon successful disease classification, the system shall query the database and retrieve a detailed treatment plan, including disease description, chemical treatments, and preventive measures, corresponding to the identified disease. |
| **Requirement Pattern** | Information Retrieval |
| **Critically** | Essential for providing actionable advice to the user. |
| **Technical issues** | Accurate mapping between model output classes and database entries. |
| **Cost and schedule** | Low |
| **Risks** | Displaying incorrect treatment for a disease. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | Disease prediction is completed. |
| **Post-Condition** | Treatment plan is displayed to the user. |

### Table 7: Scan History Management
| | |
| :--- | :--- |
| **Function Name** | Scan History Management |
| **Requirement identifier** | FR-07 |
| **Requirement Pattern Description** | Every diagnostic event that occurs shall be stored permanently in the user's profile. For each event, information recorded includes: Scan ID, Date and Time, Plant Species, Diagnosed Disease, Confidence Score, and a thumbnail of the uploaded image. |
| **Requirement Pattern** | Data Entity – Chronicle Entity |
| **Critically** | Essential for historical crop analysis and user reference. |
| **Technical issues** | Database scaling and efficient image storage (or URL referencing). |
| **Cost and schedule** | Medium |
| **Risks** | Data volume bloat over time. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | Diagnosis is completed successfully. |
| **Post-Condition** | Scan record is saved to the database. |

### Table 8: Admin Treatment Update
| | |
| :--- | :--- |
| **Function Name** | Treatment Database Management |
| **Requirement identifier** | FR-08 |
| **Requirement Pattern Description** | An authorized administrator or agricultural expert shall be able to add, modify, or delete treatment plans and disease descriptions in the database through a dedicated administrative dashboard. |
| **Requirement Pattern** | Data Entity – Configuration Entity |
| **Critically** | Essential for keeping agricultural advice up to date with modern practices. |
| **Technical issues** | Secure administrative interfaces. |
| **Cost and schedule** | Medium |
| **Risks** | Accidental deletion of crucial treatment data. |
| **Dependencies with other requirements** | FR-03 User Authorization. |
| **Pre-Condition** | User is authenticated as an Admin. |
| **Post-Condition** | Treatment database is successfully updated. |

### Table 9: Offline Image Capture
| | |
| :--- | :--- |
| **Function Name** | Offline Image Capture & Queueing |
| **Requirement identifier** | FR-09 |
| **Requirement Pattern Description** | The system shall allow farmers to take photos of plant leaves even when there is no internet connection in the field. The images will be saved locally and automatically queued for upload and AI analysis once an internet connection is restored. |
| **Requirement Pattern** | User Function / Data Sync |
| **Critically** | Highly Important for real-world agricultural environments with poor connectivity. |
| **Technical issues** | Implementing Service Workers and IndexedDB for local storage. |
| **Cost and schedule** | Medium |
| **Risks** | Local storage limits on mobile devices. |
| **Dependencies with other requirements** | FR-04 Image Upload. |
| **Pre-Condition** | User has no internet connection. |
| **Post-Condition** | Image is stored locally and queued. |

### Table 10: Plant Species Auto-Detection
| | |
| :--- | :--- |
| **Function Name** | Plant Species Auto-Detection |
| **Requirement identifier** | FR-10 |
| **Requirement Pattern Description** | Before running the disease classification model, the system shall optionally use a primary AI model to verify if the uploaded leaf actually belongs to the selected crop (e.g., verifying it is a Tomato leaf and not a random object). |
| **Requirement Pattern** | Core Computational Function |
| **Critically** | Important for reducing false positives and saving server resources. |
| **Technical issues** | Requires an additional binary classification or multi-class species ONNX model. |
| **Cost and schedule** | Medium |
| **Risks** | Increased inference time due to two sequential models. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | Image is uploaded. |
| **Post-Condition** | Species is verified before disease diagnosis. |

### Table 11: Local Pesticide Directory
| | |
| :--- | :--- |
| **Function Name** | Local Pesticide & Fertilizer Directory |
| **Requirement identifier** | FR-11 |
| **Requirement Pattern Description** | The system shall include a searchable directory of locally available pesticides and fertilizers in Egypt, mapped directly to the treatments recommended by the AI. |
| **Requirement Pattern** | Information Retrieval |
| **Critically** | Essential for making the treatments practical and actionable for Egyptian farmers. |
| **Technical issues** | Maintaining an up-to-date database of agricultural chemicals. |
| **Cost and schedule** | Low |
| **Risks** | Recommending discontinued chemicals. |
| **Dependencies with other requirements** | FR-06 Treatment Plan Generation. |
| **Pre-Condition** | User searches for a chemical or views a treatment plan. |
| **Post-Condition** | System displays local availability and chemical details. |

### Table 12: Scan Result PDF Export
| | |
| :--- | :--- |
| **Function Name** | Scan Result PDF Export |
| **Requirement identifier** | FR-12 |
| **Requirement Pattern Description** | The system shall allow farmers to export their diagnostic results and treatment plans as a formatted PDF document, making it easy to print or share with local agricultural cooperatives via WhatsApp. |
| **Requirement Pattern** | Data Export |
| **Critically** | Useful for seeking second opinions or purchasing chemicals. |
| **Technical issues** | PDF generation rendering Arabic text correctly (RTL support). |
| **Cost and schedule** | Medium |
| **Risks** | Formatting issues on different devices. |
| **Dependencies with other requirements** | FR-06 Treatment Plan Generation. |
| **Pre-Condition** | Diagnostic result is generated. |
| **Post-Condition** | PDF file is downloaded to the user's device. |

### Table 13: Expert Review Request
| | |
| :--- | :--- |
| **Function Name** | Expert Review Request |
| **Requirement identifier** | FR-13 |
| **Requirement Pattern Description** | If the AI model returns a confidence score below a certain threshold (e.g., < 60%), the system shall prompt the farmer to submit the image for manual review by a human agricultural expert. |
| **Requirement Pattern** | User Function / Workflow |
| **Critically** | Essential for maintaining diagnostic trust when the AI is uncertain. |
| **Technical issues** | Building a queue system for experts to review flagged images. |
| **Cost and schedule** | Medium |
| **Risks** | Experts may be overwhelmed with review requests. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | AI confidence score is below threshold. |
| **Post-Condition** | Image is flagged in the expert review queue. |

### Table 14: Weather-Based Preventive Alerts
| | |
| :--- | :--- |
| **Function Name** | Weather-Based Preventive Alerts |
| **Requirement identifier** | FR-14 |
| **Requirement Pattern Description** | The system shall integrate with a weather API and send preventive alerts to farmers (e.g., "High humidity expected tomorrow; consider applying fungicide to your Tomato crops to prevent Blight"). |
| **Requirement Pattern** | Automated Notification / Integration |
| **Critically** | Important for proactive crop protection. |
| **Technical issues** | Reliable integration with third-party weather APIs and matching weather conditions to disease risks. |
| **Cost and schedule** | High |
| **Risks** | API rate limits or inaccurate local weather data. |
| **Dependencies with other requirements** | FR-01 User Registration (Location data). |
| **Pre-Condition** | Specific weather conditions are forecasted for a user's governorate. |
| **Post-Condition** | Alert notification is dispatched to the user. |

### Table 15: Regional Disease Heatmap
| | |
| :--- | :--- |
| **Function Name** | Regional Disease Heatmap |
| **Requirement identifier** | FR-15 |
| **Requirement Pattern Description** | The system shall provide a visual map dashboard for administrators, plotting recent disease diagnoses across different governorates to track outbreaks and agricultural trends in real-time. |
| **Requirement Pattern** | Reporting / Visualization |
| **Critically** | Highly valuable for macro-level agricultural management and research. |
| **Technical issues** | Handling geospatial data and map rendering libraries (e.g., Leaflet or Google Maps). |
| **Cost and schedule** | High |
| **Risks** | Privacy concerns if exact farm locations are plotted instead of general regions. |
| **Dependencies with other requirements** | FR-07 Scan History Management. |
| **Pre-Condition** | Administrator accesses the dashboard. |
| **Post-Condition** | Heatmap visualization is rendered based on recent scan data. |

### Table 16: Treatment Cost Estimation
| | |
| :--- | :--- |
| **Function Name** | Treatment Cost Estimation |
| **Requirement identifier** | FR-16 |
| **Requirement Pattern Description** | The system shall display a rough estimated cost range in Egyptian Pounds (EGP) for the recommended chemical treatments based on current market averages, helping farmers plan their agricultural budget. |
| **Requirement Pattern** | Information Retrieval |
| **Critically** | Highly beneficial for the farmer's financial planning. |
| **Technical issues** | Keeping cost data updated in the database amidst price fluctuations. |
| **Cost and schedule** | Low |
| **Risks** | Prices may fluctuate rapidly and become inaccurate. |
| **Dependencies with other requirements** | FR-06 Treatment Plan Generation. |
| **Pre-Condition** | Treatment plan is generated. |
| **Post-Condition** | Estimated cost range is displayed alongside the treatment. |

### Table 17: Password Reset via Email
| | |
| :--- | :--- |
| **Function Name** | Password Reset via Email |
| **Requirement identifier** | FR-17 |
| **Requirement Pattern Description** | The system shall provide a "Forgot Password" function that allows users to reset their password by receiving a secure reset link or OTP via their registered email address. |
| **Requirement Pattern** | Access Control: Password Management |
| **Critically** | Essential for user account recovery. |
| **Technical issues** | Integration with SMTP server, secure token generation. |
| **Cost and schedule** | Low |
| **Risks** | Email delivery delays or spam filtering. |
| **Dependencies with other requirements** | FR-01 User Registration. |
| **Pre-Condition** | User has a registered account and access to their email. |
| **Post-Condition** | User can set a new password and regain access. |

### Table 18: Profile Image Management
| | |
| :--- | :--- |
| **Function Name** | Profile Image Management |
| **Requirement identifier** | FR-18 |
| **Requirement Pattern Description** | The system shall allow users to upload, update, or remove a profile picture to personalize their account dashboard. |
| **Requirement Pattern** | User Function / Profile Management |
| **Critically** | Low (Aesthetic/Personalization). |
| **Technical issues** | Image storage (Cloudinary/S3) and resizing. |
| **Cost and schedule** | Low |
| **Risks** | Storage costs for many high-res images. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User is logged in. |
| **Post-Condition** | Profile image is updated across the platform. |

### Table 19: Multi-Device Sync
| | |
| :--- | :--- |
| **Function Name** | Multi-Device Sync |
| **Requirement identifier** | FR-19 |
| **Requirement Pattern Description** | The system shall ensure that user data, including scan history and farm profiles, is synchronized across all devices (mobile app, desktop web) used by the same account. |
| **Requirement Pattern** | Data Sync |
| **Critically** | Important for seamless user experience. |
| **Technical issues** | Conflict resolution during simultaneous updates. |
| **Cost and schedule** | Medium |
| **Risks** | Data inconsistency if sync fails. |
| **Dependencies with other requirements** | FR-07 Scan History Management. |
| **Pre-Condition** | User is logged in on multiple devices. |
| **Post-Condition** | Consistent data state across all platforms. |

### Table 20: Account Deletion Request
| | |
| :--- | :--- |
| **Function Name** | Account Deletion Request |
| **Requirement identifier** | FR-20 |
| **Requirement Pattern Description** | The system shall provide a clear option for users to request the permanent deletion of their account and all associated personal data, in compliance with GDPR/Privacy laws. |
| **Requirement Pattern** | Data Privacy / Lifecycle |
| **Critically** | Essential for legal compliance. |
| **Technical issues** | Implementing cascading deletes in the database. |
| **Cost and schedule** | Low |
| **Risks** | Accidental deletion by unauthorized parties. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User is logged in and verifies identity. |
| **Post-Condition** | User data is wiped or anonymized. |

### Table 21: User Activity Log
| | |
| :--- | :--- |
| **Function Name** | User Activity Log |
| **Requirement identifier** | FR-21 |
| **Requirement Pattern Description** | The system shall maintain a log of recent account activities (e.g., login times, password changes, profile updates) which the user can view for security monitoring. |
| **Requirement Pattern** | Security Auditing |
| **Critically** | Important for account security awareness. |
| **Technical issues** | Efficient logging without impacting performance. |
| **Cost and schedule** | Low |
| **Risks** | Bloating the database with logs. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User accesses security settings. |
| **Post-Condition** | Activity list is displayed to the user. |

### Table 22: Farm Profile Management
| | |
| :--- | :--- |
| **Function Name** | Farm Profile Management |
| **Requirement identifier** | FR-22 |
| **Requirement Pattern Description** | Users shall be able to create and manage multiple "Farm Profiles" specifying farm size, primary crops, and irrigation types to receive more tailored advice. |
| **Requirement Pattern** | User Function / Profile Management |
| **Critically** | Important for localized treatment recommendations. |
| **Technical issues** | Managing relational data for multiple farms per user. |
| **Cost and schedule** | Medium |
| **Risks** | Complex UI for managing multiple profiles. |
| **Dependencies with other requirements** | FR-01 User Registration. |
| **Pre-Condition** | User is authenticated. |
| **Post-Condition** | Farm profiles are saved and used for context-aware alerts. |

### Table 23: Image Quality Validation
| | |
| :--- | :--- |
| **Function Name** | Image Quality Validation |
| **Requirement identifier** | FR-23 |
| **Requirement Pattern Description** | The system shall automatically analyze the uploaded image for blurriness, low lighting, or distance before inference, and prompt the user if the quality is insufficient for a reliable diagnosis. |
| **Requirement Pattern** | Data Pre-processing |
| **Critically** | Essential for maintaining AI accuracy. |
| **Technical issues** | Implementing fast edge-detection or Laplacian variance filters. |
| **Cost and schedule** | Medium |
| **Risks** | Frustrating users with too many "low quality" alerts. |
| **Dependencies with other requirements** | FR-04 Image Upload. |
| **Pre-Condition** | Image is uploaded. |
| **Post-Condition** | Image is either accepted or rejected with feedback. |

### Table 24: Disease Severity Estimation
| | |
| :--- | :--- |
| **Function Name** | Disease Severity Estimation |
| **Requirement identifier** | FR-24 |
| **Requirement Pattern Description** | In addition to identification, the system shall provide an estimated severity level (e.g., Low, Medium, High) based on the percentage of the leaf area affected by the disease. |
| **Requirement Pattern** | Advanced AI Inference |
| **Critically** | Important for deciding treatment urgency. |
| **Technical issues** | Requires semantic segmentation or advanced lesion counting. |
| **Cost and schedule** | High |
| **Risks** | High margin of error in estimation. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | Disease is identified. |
| **Post-Condition** | Severity level is displayed in the result modal. |

### Table 25: Multi-Leaf Batch Analysis
| | |
| :--- | :--- |
| **Function Name** | Multi-Leaf Batch Analysis |
| **Requirement identifier** | FR-25 |
| **Requirement Pattern Description** | The system shall allow users to upload up to 5 images of different leaves from the same plant simultaneously to provide a more holistic field diagnosis. |
| **Requirement Pattern** | Batch Processing |
| **Critically** | Important for increasing diagnostic confidence. |
| **Technical issues** | Orchestrating parallel inference calls without crashing the server. |
| **Cost and schedule** | Medium |
| **Risks** | Increased wait times for results. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | User selects multiple files. |
| **Post-Condition** | Combined report is generated for all leaves. |

### Table 26: AI Model Feedback Loop
| | |
| :--- | :--- |
| **Function Name** | AI Model Feedback Loop |
| **Requirement identifier** | FR-26 |
| **Requirement Pattern Description** | Users shall be able to provide feedback on the accuracy of the diagnosis (e.g., "Correct", "Incorrect", "Unsure"). This data shall be logged to help retrain and improve future models. |
| **Requirement Pattern** | Data Collection / Feedback |
| **Critically** | Essential for long-term AI improvement. |
| **Technical issues** | Designing a simple, non-intrusive feedback UI. |
| **Cost and schedule** | Low |
| **Risks** | Biased or incorrect user feedback. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | Diagnosis is displayed. |
| **Post-Condition** | Feedback is stored with the scan record. |

### Table 27: Expert Live Chat Support
| | |
| :--- | :--- |
| **Function Name** | Expert Live Chat Support |
| **Requirement identifier** | FR-27 |
| **Requirement Pattern Description** | The system shall provide a real-time chat interface where farmers can connect with verified agricultural experts to discuss complex disease symptoms and receive personalized advice. |
| **Requirement Pattern** | Communication / Workflow |
| **Critically** | Important for building user trust and providing high-quality support. |
| **Technical issues** | Implementing WebSockets (e.g., Socket.io) for real-time messaging. |
| **Cost and schedule** | High |
| **Risks** | High latency or server load during peak chat hours. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User is logged in and initiates a chat session. |
| **Post-Condition** | Chat session is established with an available expert. |

### Table 28: Community Discussion Forum
| | |
| :--- | :--- |
| **Function Name** | Community Discussion Forum |
| **Requirement identifier** | FR-28 |
| **Requirement Pattern Description** | The system shall host a forum where farmers can post questions, share photos of their crops, and exchange experiences with other users in a peer-to-peer knowledge network. |
| **Requirement Pattern** | Community Interaction |
| **Critically** | Important for community building and collective learning. |
| **Technical issues** | Moderation tools and handling threaded discussions. |
| **Cost and schedule** | Medium |
| **Risks** | Potential for misinformation or spam without proper moderation. |
| **Dependencies with other requirements** | FR-01 User Registration. |
| **Pre-Condition** | User is authenticated. |
| **Post-Condition** | User can post and reply to forum threads. |

### Table 29: Success Story Sharing
| | |
| :--- | :--- |
| **Function Name** | Success Story Sharing |
| **Requirement identifier** | FR-29 |
| **Requirement Pattern Description** | Farmers shall be able to share "Success Stories" (e.g., before and after photos of a treated crop) to encourage other users and validate the system's effectiveness. |
| **Requirement Pattern** | Content Creation |
| **Critically** | Useful for marketing and social proof. |
| **Technical issues** | Managing high-resolution "before/after" image pairs. |
| **Cost and schedule** | Medium |
| **Risks** | Low user participation. |
| **Dependencies with other requirements** | FR-18 Profile Management. |
| **Pre-Condition** | User has a successful treatment history. |
| **Post-Condition** | Story is published to the public or community feed. |

### Table 30: Regional Disease Outbreak Notifications
| | |
| :--- | :--- |
| **Function Name** | Regional Disease Outbreak Notifications |
| **Requirement identifier** | FR-30 |
| **Requirement Pattern Description** | The system shall automatically notify users if a high number of disease scans are reported in their specific governorate or neighboring areas. |
| **Requirement Pattern** | Automated Alerting |
| **Critically** | Highly Important for early warning and prevention. |
| **Technical issues** | Implementing a spatial data trigger in the database. |
| **Cost and schedule** | Medium |
| **Risks** | False alarms if data is skewed. |
| **Dependencies with other requirements** | FR-15 Regional Heatmap. |
| **Pre-Condition** | Outbreak threshold is reached in a region. |
| **Post-Condition** | Push notification or SMS is sent to users in that region. |

### Table 31: Expert Consultation Booking
| | |
| :--- | :--- |
| **Function Name** | Expert Consultation Booking |
| **Requirement identifier** | FR-31 |
| **Requirement Pattern Description** | The system shall allow farmers to book formal video or in-person consultations with agricultural experts for specialized field audits. |
| **Requirement Pattern** | Scheduling / E-commerce |
| **Critically** | Important for professional-level agricultural services. |
| **Technical issues** | Calendar integration and payment gateway processing. |
| **Cost and schedule** | High |
| **Risks** | No-shows or scheduling conflicts. |
| **Dependencies with other requirements** | FR-02 User Authentication. |
| **Pre-Condition** | User selects an expert and an available time slot. |
| **Post-Condition** | Appointment is confirmed and added to both calendars. |

### Table 32: Voice-to-Text Support for Farmers
| | |
| :--- | :--- |
| **Function Name** | Voice-to-Text Support |
| **Requirement identifier** | FR-32 |
| **Requirement Pattern Description** | To accommodate users with lower literacy or those working in the field, the system shall support voice-to-text input for searching diseases and asking questions in the forum. |
| **Requirement Pattern** | Accessibility Function |
| **Critically** | Essential for inclusivity in rural areas. |
| **Technical issues** | Integrating with Web Speech API or external NLP services (e.g., Google Speech-to-Text). |
| **Cost and schedule** | Medium |
| **Risks** | Inaccuracy in recognizing local Egyptian dialects. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User grants microphone access. |
| **Post-Condition** | Spoken words are converted into text input. |

### Table 33: Social Media Result Sharing
| | |
| :--- | :--- |
| **Function Name** | Social Media Result Sharing |
| **Requirement identifier** | FR-33 |
| **Requirement Pattern Description** | The system shall provide one-click sharing buttons for users to post their diagnostic results (with privacy controls) to platforms like WhatsApp, Facebook, and Twitter. |
| **Requirement Pattern** | External Integration |
| **Critically** | Useful for peer advice and platform growth. |
| **Technical issues** | Generating dynamic social media preview cards (OpenGraph tags). |
| **Cost and schedule** | Low |
| **Risks** | Privacy leakage if default settings are too open. |
| **Dependencies with other requirements** | FR-12 PDF Export. |
| **Pre-Condition** | Diagnosis is completed. |
| **Post-Condition** | Link or image is shared to the selected social platform. |

### Table 34: Offline Knowledge Base Access
| | |
| :--- | :--- |
| **Function Name** | Offline Knowledge Base |
| **Requirement identifier** | FR-34 |
| **Requirement Pattern Description** | The system shall allow users to download a "Crop Health Manual" for offline use, containing basic disease descriptions and preventive tips for the crops they manage. |
| **Requirement Pattern** | Data Persistence / Offline |
| **Critically** | Important for areas with zero connectivity. |
| **Technical issues** | Efficient local caching of text and optimized small images. |
| **Cost and schedule** | Medium |
| **Risks** | Manual content becoming outdated. |
| **Dependencies with other requirements** | FR-09 Offline Capture. |
| **Pre-Condition** | User selects "Download for Offline". |
| **Post-Condition** | Content is stored in IndexedDB or local storage. |

### Table 35: Nearby Agricultural Expert Locator
| | |
| :--- | :--- |
| **Function Name** | Nearby Expert Locator |
| **Requirement identifier** | FR-35 |
| **Requirement Pattern Description** | Using GPS, the system shall show a list of the nearest verified agricultural experts, pesticide shops, and cooperatives to the farmer's current location. |
| **Requirement Pattern** | Geospatial Search |
| **Critically** | Highly Important for real-world action. |
| **Technical issues** | Geolocation API and distance calculation logic. |
| **Cost and schedule** | Medium |
| **Risks** | Inaccurate GPS data in remote areas. |
| **Dependencies with other requirements** | FR-01 User Registration (Location). |
| **Pre-Condition** | User enables location services. |
| **Post-Condition** | Map or list of nearby resources is displayed. |

### Table 36: Crop-Specific Specialist Directory
| | |
| :--- | :--- |
| **Function Name** | Crop-Specific Specialist Directory |
| **Requirement identifier** | FR-36 |
| **Requirement Pattern Description** | The system shall categorize experts by their specialty (e.g., Mango specialist, Citrus pathologist) so farmers can reach the most relevant professional for their crop. |
| **Requirement Pattern** | Information Retrieval / Directory |
| **Critically** | Important for specialized agricultural needs. |
| **Technical issues** | Tagging and filtering expert profiles. |
| **Cost and schedule** | Low |
| **Risks** | Limited number of specialists in certain categories. |
| **Dependencies with other requirements** | FR-27 Expert Chat. |
| **Pre-Condition** | User filters the expert list. |
| **Post-Condition** | Relevant specialists are displayed. |

### Table 37: Pesticide Safety & Dosage Calculator
| | |
| :--- | :--- |
| **Function Name** | Pesticide Safety & Dosage Calculator |
| **Requirement identifier** | FR-37 |
| **Requirement Pattern Description** | The system shall provide a tool that calculates the correct dosage of pesticides or fertilizers based on the user's farm size and the specific chemical concentration. |
| **Requirement Pattern** | Computational Utility |
| **Critically** | Essential for preventing chemical waste and ensuring crop safety. |
| **Technical issues** | Implementing mathematical formulas for various chemical types. |
| **Cost and schedule** | Low |
| **Risks** | Incorrect calculations if user input is wrong. |
| **Dependencies with other requirements** | FR-22 Farm Profile Management. |
| **Pre-Condition** | User enters farm size and chemical type. |
| **Post-Condition** | System displays the recommended dosage and safety warnings. |

### Table 38: Personalized Planting Calendar
| | |
| :--- | :--- |
| **Function Name** | Personalized Planting Calendar |
| **Requirement identifier** | FR-38 |
| **Requirement Pattern Description** | The system shall generate a custom planting and harvesting calendar based on the crops listed in the user's farm profile and local seasonal data. |
| **Requirement Pattern** | Planning / Scheduling |
| **Critically** | Important for farm management efficiency. |
| **Technical issues** | Managing seasonal data for different regions in Egypt. |
| **Cost and schedule** | Medium |
| **Risks** | Changes in climate patterns making old data inaccurate. |
| **Dependencies with other requirements** | FR-22 Farm Profile Management. |
| **Pre-Condition** | User specifies crops in their profile. |
| **Post-Condition** | A dynamic calendar is displayed with key dates. |

### Table 39: Irrigation and Soil Health Tips
| | |
| :--- | :--- |
| **Function Name** | Irrigation and Soil Health Tips |
| **Requirement identifier** | FR-39 |
| **Requirement Pattern Description** | The system shall provide actionable tips on irrigation frequency and soil nutrient management based on the crop type and the current season. |
| **Requirement Pattern** | Advisory Content |
| **Critically** | Important for long-term crop health. |
| **Technical issues** | Curating a database of expert soil health advice. |
| **Cost and schedule** | Low |
| **Risks** | Generic advice not matching specific soil conditions. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User views the "Crop Care" section. |
| **Post-Condition** | Relevant tips are displayed. |

### Table 40: Local Agricultural News Feed
| | |
| :--- | :--- |
| **Function Name** | Local Agricultural News Feed |
| **Requirement identifier** | FR-40 |
| **Requirement Pattern Description** | The system shall feature a news section that aggregates updates from the Egyptian Ministry of Agriculture and other relevant local sources. |
| **Requirement Pattern** | Information Feed |
| **Critically** | Important for keeping farmers informed about policy changes or new regulations. |
| **Technical issues** | Integrating RSS feeds or manual CMS updates. |
| **Cost and schedule** | Low |
| **Risks** | Feed downtime or irrelevant content. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User accesses the News dashboard. |
| **Post-Condition** | Latest agricultural news headlines are displayed. |

### Table 41: Video Tutorials for Chemical Application
| | |
| :--- | :--- |
| **Function Name** | Video Tutorials for Application |
| **Requirement identifier** | FR-41 |
| **Requirement Pattern Description** | The system shall include a library of short, practical video tutorials showing farmers how to safely mix and apply the recommended treatments. |
| **Requirement Pattern** | Multimedia Content |
| **Critically** | Important for ensuring treatments are applied correctly. |
| **Technical issues** | Managing video hosting and bandwidth for mobile users. |
| **Cost and schedule** | Medium |
| **Risks** | High data usage for users with limited internet. |
| **Dependencies with other requirements** | FR-06 Treatment Plan Generation. |
| **Pre-Condition** | User views a treatment plan. |
| **Post-Condition** | Relevant video tutorial is available for playback. |

### Table 42: Sustainable Farming Guide
| | |
| :--- | :--- |
| **Function Name** | Sustainable Farming Guide |
| **Requirement identifier** | FR-42 |
| **Requirement Pattern Description** | The system shall provide information on organic and sustainable farming alternatives to minimize the use of harsh chemicals. |
| **Requirement Pattern** | Educational Content |
| **Critically** | Important for environmentally conscious farming. |
| **Technical issues** | Maintaining an up-to-date organic pesticide database. |
| **Cost and schedule** | Low |
| **Risks** | Lower efficacy of some organic treatments compared to chemicals. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User toggles "Sustainable Options". |
| **Post-Condition** | Organic alternatives are prioritized in the treatment list. |

### Table 43: User Role Management
| | |
| :--- | :--- |
| **Function Name** | User Role Management |
| **Requirement identifier** | FR-43 |
| **Requirement Pattern Description** | Administrators shall be able to promote regular users to "Expert" status or demote them, and manage staff permissions for the administrative dashboard. |
| **Requirement Pattern** | Administrative Control |
| **Critically** | Essential for system governance. |
| **Technical issues** | Implementing granular RBAC (Role-Based Access Control). |
| **Cost and schedule** | Medium |
| **Risks** | Unauthorized promotion if admin account is compromised. |
| **Dependencies with other requirements** | FR-03 User Authorization. |
| **Pre-Condition** | User is logged in as a Super Admin. |
| **Post-Condition** | User roles and permissions are updated in the database. |

### Table 44: System Health Monitoring Dashboard
| | |
| :--- | :--- |
| **Function Name** | System Health Dashboard |
| **Requirement identifier** | FR-44 |
| **Requirement Pattern Description** | Administrators shall have access to a real-time dashboard showing server CPU usage, memory levels, AI inference latency, and active user counts. |
| **Requirement Pattern** | Monitoring / Diagnostics |
| **Critically** | Essential for system reliability. |
| **Technical issues** | Integrating with monitoring tools like Prometheus or custom health-check endpoints. |
| **Cost and schedule** | Medium |
| **Risks** | Monitoring tool itself consuming too many resources. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | Admin accesses the system dashboard. |
| **Post-Condition** | Real-time performance metrics are visualized. |

### Table 45: Bulk Treatment Database Import/Export
| | |
| :--- | :--- |
| **Function Name** | Bulk Data Management |
| **Requirement identifier** | FR-45 |
| **Requirement Pattern Description** | Administrators shall be able to import or export treatment plans and disease data in bulk using CSV or JSON formats for rapid updates. |
| **Requirement Pattern** | Data Export / Import |
| **Critically** | Important for managing large datasets. |
| **Technical issues** | Data validation during bulk import to prevent corruption. |
| **Cost and schedule** | Low |
| **Risks** | Overwriting existing data with incorrect bulk files. |
| **Dependencies with other requirements** | FR-08 Admin Treatment Update. |
| **Pre-Condition** | Admin uploads a valid CSV/JSON file. |
| **Post-Condition** | Database is updated with new records. |

### Table 46: AI Model Version Management
| | |
| :--- | :--- |
| **Function Name** | AI Model Version Management |
| **Requirement identifier** | FR-46 |
| **Requirement Pattern Description** | The system shall allow administrators to switch between different versions of an ONNX model (e.g., v1.0 vs v1.1) to test improvements or rollback if issues occur. |
| **Requirement Pattern** | Configuration Management |
| **Critically** | Essential for safe AI deployment. |
| **Technical issues** | Dynamic loading of model files based on configuration flags. |
| **Cost and schedule** | Medium |
| **Risks** | Downtime during model switching. |
| **Dependencies with other requirements** | FR-05 AI Disease Classification. |
| **Pre-Condition** | New model file is uploaded to the server. |
| **Post-Condition** | System points to the new model version for inference. |

### Table 47: User Feedback Sentiment Analysis
| | |
| :--- | :--- |
| **Function Name** | User Feedback Analysis |
| **Requirement identifier** | FR-47 |
| **Requirement Pattern Description** | The system shall automatically analyze text feedback from users to identify common complaints or areas of satisfaction using basic NLP sentiment analysis. |
| **Requirement Pattern** | Analytical Function |
| **Critically** | Important for improving user experience. |
| **Technical issues** | Language support for Arabic sentiment analysis. |
| **Cost and schedule** | Medium |
| **Risks** | Misinterpretation of sarcasm or local idioms. |
| **Dependencies with other requirements** | FR-26 AI Model Feedback Loop. |
| **Pre-Condition** | Sufficient feedback data is collected. |
| **Post-Condition** | Sentiment reports are generated for administrators. |

### Table 48: Regional Statistical Reporting
| | |
| :--- | :--- |
| **Function Name** | Regional Statistical Reporting |
| **Requirement identifier** | FR-48 |
| **Requirement Pattern Description** | The system shall generate weekly/monthly reports in PDF or Excel format summarizing disease trends by governorate for government agricultural offices. |
| **Requirement Pattern** | Reporting |
| **Critically** | Highly Important for macro-level agricultural policy. |
| **Technical issues** | Aggregating data across time and space efficiently. |
| **Cost and schedule** | Medium |
| **Risks** | High server load during large report generation. |
| **Dependencies with other requirements** | FR-07 Scan History Management. |
| **Pre-Condition** | Admin triggers report generation. |
| **Post-Condition** | Downloadable report file is generated. |

### Table 49: Automated Database Backup
| | |
| :--- | :--- |
| **Function Name** | Automated Database Backup |
| **Requirement identifier** | FR-49 |
| **Requirement Pattern Description** | The system shall perform automated daily backups of the MongoDB database and store them in a secure, redundant cloud storage location. |
| **Requirement Pattern** | Data Persistence / Maintenance |
| **Critically** | Essential for disaster recovery. |
| **Technical issues** | Configuring automated dump scripts and cloud storage integration. |
| **Cost and schedule** | Low |
| **Risks** | Backup failure without notification. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | System is operational. |
| **Post-Condition** | Backup file is created and stored securely. |

### Table 50: Content Management System (CMS) for News
| | |
| :--- | :--- |
| **Function Name** | News Content Management |
| **Requirement identifier** | FR-50 |
| **Requirement Pattern Description** | Authorized staff shall have access to a simple CMS to write, edit, and publish agricultural news articles and updates for the user feed. |
| **Requirement Pattern** | Content Management |
| **Critically** | Important for keeping the news feed fresh and relevant. |
| **Technical issues** | Building a rich-text editor (e.g., Quill or CKEditor) in the admin panel. |
| **Cost and schedule** | Medium |
| **Risks** | Publishing incorrect or unverified information. |
| **Dependencies with other requirements** | FR-40 Local Agricultural News Feed. |
| **Pre-Condition** | Admin is logged in. |
| **Post-Condition** | News article is published to the user-facing feed. |

### Table 51: Expert Verification & Certification
| | |
| :--- | :--- |
| **Function Name** | Expert Verification Workflow |
| **Requirement identifier** | FR-51 |
| **Requirement Pattern Description** | The system shall include a workflow for verifying the credentials of agricultural experts before granting them "Verified" status on the platform. |
| **Requirement Pattern** | Workflow / Trust |
| **Critically** | Highly Important for ensuring the quality of advice. |
| **Technical issues** | Secure document upload and review interface. |
| **Cost and schedule** | Medium |
| **Risks** | Fraudulent credentials passing review. |
| **Dependencies with other requirements** | FR-43 User Role Management. |
| **Pre-Condition** | Expert candidate uploads their certification. |
| **Post-Condition** | Account is flagged as "Verified" after admin review. |

### Table 52: Audit Trail for Treatment Changes
| | |
| :--- | :--- |
| **Function Name** | Treatment Change Audit Trail |
| **Requirement identifier** | FR-52 |
| **Requirement Pattern Description** | The system shall log every change made to the treatment database, including who made the change, what was changed, and when. |
| **Requirement Pattern** | Security Auditing |
| **Critically** | Important for tracking accountability in agricultural advice. |
| **Technical issues** | Maintaining a detailed "version history" for treatment records. |
| **Cost and schedule** | Low |
| **Risks** | Increasing database complexity. |
| **Dependencies with other requirements** | FR-08 Admin Treatment Update. |
| **Pre-Condition** | Admin modifies a treatment record. |
| **Post-Condition** | Change is recorded in the audit log. |

### Table 53: Multi-Language Support
| | |
| :--- | :--- |
| **Function Name** | Multi-Language Interface |
| **Requirement identifier** | FR-53 |
| **Requirement Pattern Description** | The system shall support a toggle to switch the entire user interface and diagnostic results between Arabic and English. |
| **Requirement Pattern** | Localization |
| **Critically** | Essential for accessibility to all segments of the Egyptian population. |
| **Technical issues** | Implementing i18n (Internationalization) and RTL (Right-to-Left) layout support. |
| **Cost and schedule** | Medium |
| **Risks** | Inaccurate translations of technical agricultural terms. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User selects a language from settings. |
| **Post-Condition** | UI updates instantly to the selected language. |

### Table 54: Dark Mode / High Contrast UI
| | |
| :--- | :--- |
| **Function Name** | Dark Mode & High Contrast UI |
| **Requirement identifier** | FR-54 |
| **Requirement Pattern Description** | The system shall provide a "Dark Mode" and a "High Contrast" mode to improve readability for users with visual impairments or in low-light field conditions. |
| **Requirement Pattern** | Accessibility |
| **Critically** | Important for user comfort and accessibility. |
| **Technical issues** | Managing CSS variables for different color themes. |
| **Cost and schedule** | Low |
| **Risks** | UI elements becoming unreadable in some themes. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User toggles the theme in settings. |
| **Post-Condition** | Visual theme is updated across the platform. |

### Table 55: Real-time Push Notifications
| | |
| :--- | :--- |
| **Function Name** | Real-time Push Notifications |
| **Requirement identifier** | FR-55 |
| **Requirement Pattern Description** | The system shall send push notifications to users' devices for critical alerts, such as outbreak warnings, weather alerts, or expert chat replies. |
| **Requirement Pattern** | Notification System |
| **Critically** | Essential for time-sensitive communication. |
| **Technical issues** | Integrating with FCM (Firebase Cloud Messaging) or Web Push API. |
| **Cost and schedule** | Medium |
| **Risks** | Notification fatigue leading users to disable them. |
| **Dependencies with other requirements** | FR-30 Regional Outbreak Notifications. |
| **Pre-Condition** | Critical event occurs. |
| **Post-Condition** | Notification appears on the user's device. |

### Table 56: GPS-based Farm Tagging
| | |
| :--- | :--- |
| **Function Name** | GPS-based Farm Tagging |
| **Requirement identifier** | FR-56 |
| **Requirement Pattern Description** | Users shall be able to tag the exact GPS coordinates of their farm parcels to receive hyper-local agricultural advice. |
| **Requirement Pattern** | Geospatial Function |
| **Critically** | Important for precise agricultural mapping. |
| **Technical issues** | Handling high-precision coordinate data. |
| **Cost and schedule** | Low |
| **Risks** | Privacy concerns regarding exact farm locations. |
| **Dependencies with other requirements** | FR-22 Farm Profile Management. |
| **Pre-Condition** | User tags location on a map. |
| **Post-Condition** | Location is saved to the farm profile. |

### Table 57: App Usage Analytics
| | |
| :--- | :--- |
| **Function Name** | App Usage Analytics |
| **Requirement identifier** | FR-57 |
| **Requirement Pattern Description** | The system shall collect anonymized usage data (e.g., most popular crops scanned, average session time) to help developers prioritize new features. |
| **Requirement Pattern** | Telemetry / Analytics |
| **Critically** | Important for data-driven product improvement. |
| **Technical issues** | Integrating with Google Analytics or a custom internal logging system. |
| **Cost and schedule** | Low |
| **Risks** | Privacy concerns if data is not properly anonymized. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User interacts with the application. |
| **Post-Condition** | Interaction event is logged. |

### Table 58: FAQ and Automated Help Bot
| | |
| :--- | :--- |
| **Function Name** | FAQ & Help Bot |
| **Requirement identifier** | FR-58 |
| **Requirement Pattern Description** | The system shall include an automated chatbot to answer frequently asked questions about the app's features and basic crop care. |
| **Requirement Pattern** | Self-Service Support |
| **Critically** | Important for reducing the load on human experts. |
| **Technical issues** | Building a rule-based or AI-powered chatbot. |
| **Cost and schedule** | Medium |
| **Risks** | Bot giving confusing or circular answers. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User opens the Help section. |
| **Post-Condition** | Chatbot initiates a support dialogue. |

### Table 59: Feedback Rating for UI/UX
| | |
| :--- | :--- |
| **Function Name** | UI/UX Feedback Rating |
| **Requirement identifier** | FR-59 |
| **Requirement Pattern Description** | The system shall periodically ask users to rate the ease of use of the interface (1-5 stars) to monitor general satisfaction. |
| **Requirement Pattern** | Feedback / Survey |
| **Critically** | Important for usability monitoring. |
| **Technical issues** | Designing a non-intrusive survey modal. |
| **Cost and schedule** | Low |
| **Risks** | Low response rate. |
| **Dependencies with other requirements** | None. |
| **Pre-Condition** | User completes a specific number of scans. |
| **Post-Condition** | Rating is stored in the database. |

### Table 60: Terms of Service & Privacy Policy Consent
| | |
| :--- | :--- |
| **Function Name** | Legal Consent Management |
| **Requirement identifier** | FR-60 |
| **Requirement Pattern Description** | The system shall ensure every user explicitly agrees to the Terms of Service and Privacy Policy during registration, and logs their consent. |
| **Requirement Pattern** | Compliance / Workflow |
| **Critically** | Essential for legal protection and user transparency. |
| **Technical issues** | Managing versioned legal documents and consent logs. |
| **Cost and schedule** | Low |
| **Risks** | Users skipping the text without reading (standard behavior). |
| **Dependencies with other requirements** | FR-01 User Registration. |
| **Pre-Condition** | User starts the registration process. |
| **Post-Condition** | Registration is only allowed after consent is checked. |

---

## 4 Interface Requirements

This section describes how the software interfaces with other software products or users for input or output.

### 4.1 User Interfaces
The system provides a responsive web interface accessible via desktop and mobile devices. Users can register, log in, select plant types, upload images, view diagnostic results, and track history. The interface utilizes a "Glassmorphism" aesthetic to ensure a modern, premium feel while maintaining simplicity for users with varying technical expertise.

#### 4.1.1 GUI
The graphical user interface includes:
- **Authentication Screens:** Login and Registration forms with validation.
- **Dashboard:** The primary interface for selecting a crop (Rice, Guava, etc.) and uploading an image.
- **Results View:** A modal or page displaying the uploaded image, the identified disease, confidence bar, and the actionable treatment plan.
- **History View:** A tabular or grid layout showing past scans sorted by date.

#### 4.1.2 CLI
The command-line interface is utilized strictly by developers and server administrators to run build scripts (e.g., `npm run dev`, `npm start`), manage database migrations, and monitor server logs.

#### 4.1.3 API
The Application Programming Interface handles client-server communication:
- `POST /api/auth/register` & `POST /api/auth/login`: Handles user authentication.
- `POST /api/analyze`: Accepts `multipart/form-data` containing the image and species type, returning a JSON object with the diagnosis.
- `GET /api/history`: Retrieves the authenticated user's scan history.

#### 4.1.4 Diagnostics or ROM
Diagnostic Features include:
- **Error Logging:** All system errors, failed model inferences, and API exceptions are logged with timestamps.
- **Model Performance Monitoring:** Logs the inference time in milliseconds to monitor server load.
- **Debug Mode:** Optional verbose logging for the ONNX runtime to trace tensor shapes and memory usage during testing.

### 4.2 Hardware Interfaces
The system must operate on standard web servers (Node.js runtime) and support typical client devices (PCs, tablets, smartphones) with modern web browsers. It requires hardware access to the client's device camera or local file system to facilitate the image upload process.

### 4.3 Communications Interfaces
All communication between the frontend web application and the Node.js backend must be conducted over HTTP/HTTPS. Connections to the MongoDB Atlas database utilize the encrypted `mongodb+srv://` protocol to ensure data security.

### 4.4 Software Interfaces
The application interfaces heavily with the **ONNX Runtime for Node.js** to execute the machine learning models. It also interfaces with the **Sharp** image processing library for resizing and formatting inputs before they are passed to the AI models.

---

## 5 Performance Requirements

The application must deliver a consistently smooth, responsive, and reliable experience for all users under expected operational conditions.

### Table 1: Inference Speed (NFR-01)
| | |
| :--- | :--- |
| **Requirement Name** | Inference Response Time |
| **Requirement identifier** | NFR-01 |
| **Description** | Each image analysis operation shall return diagnostic results to the user interface within a specified time limit after the image upload is complete. |
| **Critically** | High |
| **Metric/Target** | 3 - 5 seconds (assuming standard 4G/Broadband connection). |
| **Risks** | High server load or extremely large image files increasing latency. |

### Table 2: Concurrent User Capacity (NFR-02)
| | |
| :--- | :--- |
| **Requirement Name** | Scalability & Concurrency |
| **Requirement identifier** | NFR-02 |
| **Requirement Pattern** | The system architecture must capably handle simultaneous image uploads and inferences without crashing the Node.js process. |
| **Critically** | High |
| **Metric/Target** | 50 - 100 simultaneous active users performing AI inference. |
| **Risks** | Out-of-Memory (OOM) errors on limited cloud hosting tiers. |

### Table 3: System Availability (NFR-03)
| | |
| :--- | :--- |
| **Requirement Name** | Service Uptime |
| **Requirement identifier** | NFR-03 |
| **Description** | The Planet Leaf Analyzer web application shall be accessible to users with minimal downtime for maintenance. |
| **Critically** | Medium |
| **Metric/Target** | 99.9% monthly uptime. |
| **Risks** | Cloud provider outages or unexpected database connection failures. |

### Table 4: API Response Latency (NFR-04)
| | |
| :--- | :--- |
| **Requirement Name** | API Performance |
| **Requirement identifier** | NFR-04 |
| **Description** | Standard API requests (e.g., retrieving scan history, fetching user profile) must be processed and returned quickly. |
| **Critically** | Medium |
| **Metric/Target** | < 500ms for non-AI database queries. |
| **Risks** | Slow database indexing as the record count grows. |

---

## 6 Design Constraints

### 6.1 Standards Compliance
The Planet Leaf Analyzer Web Application must comply with relevant standards:
- **Data Protection:** Compliance with personal data protection regulations, ensuring user emails and scan histories are kept confidential.
- **Coding Standards:** Must adhere to modern ES6+ JavaScript standards, secure REST API practices, and proper asynchronous error handling in Node.js.

### 6.2 Hardware Limitations
The backend server is constrained by the memory limits of the chosen hosting provider (e.g., free tiers on Render or Vercel). The machine learning models must not exceed the available RAM, requiring careful model quantization or optimization if limits are reached.

---

## 7 Other non-functional attributes

### Table 5: Password Encryption (NFR-05)
| | |
| :--- | :--- |
| **Requirement Name** | Data Security - Encryption |
| **Requirement identifier** | NFR-05 |
| **Description** | All sensitive user data, specifically passwords, must be hashed before being stored in the database. |
| **Critically** | Essential |
| **Metric/Target** | Use of `bcrypt` with a minimum salt round of 10. |
| **Risks** | Data breach exposing plain-text passwords if hashing is bypassed. |

### Table 6: Session Management (NFR-06)
| | |
| :--- | :--- |
| **Requirement Name** | Secure Authentication |
| **Requirement identifier** | NFR-06 |
| **Description** | The system shall maintain secure user sessions using encrypted tokens that expire after a period of inactivity. |
| **Critically** | High |
| **Metric/Target** | JWT (JSON Web Tokens) with a 24-hour expiration. |
| **Risks** | Token hijacking if the connection is not over HTTPS. |

### Table 7: Mobile Responsiveness (NFR-07)
| | |
| :--- | :--- |
| **Requirement Name** | Usability - Cross-Device |
| **Requirement identifier** | NFR-07 |
| **Description** | The user interface must adapt seamlessly to different screen sizes, specifically optimizing for smartphone browsers used in the field. |
| **Critically** | High |
| **Metric/Target** | 100% functionality on screens from 360px width upwards. |
| **Risks** | Poor user experience on low-end mobile devices. |

### Table 8: RTL Support (NFR-08)
| | |
| :--- | :--- |
| **Requirement Name** | Localization & Accessibility |
| **Requirement identifier** | NFR-08 |
| **Description** | The system interface must support Right-to-Left (RTL) layout when the Arabic language is selected to ensure natural readability for Egyptian farmers. |
| **Critically** | Essential |
| **Metric/Target** | Complete UI mirroring for Arabic localization. |
| **Risks** | Misaligned UI elements in RTL mode. |

### Table 9: Database Backup Frequency (NFR-09)
| | |
| :--- | :--- |
| **Requirement Name** | Reliability - Data Integrity |
| **Requirement identifier** | NFR-09 |
| **Description** | To prevent data loss, the system must perform regular automated backups of the entire application database. |
| **Critically** | High |
| **Metric/Target** | Daily automated backups to a secondary cloud location. |
| **Risks** | Potential loss of user scan history in case of primary database failure. |

### Table 10: Error Recovery Time (NFR-10)
| | |
| :--- | :--- |
| **Requirement Name** | Reliability - Recovery |
| **Requirement identifier** | NFR-10 |
| **Description** | The system must be able to automatically restart and recover from unexpected server-side crashes without manual intervention. |
| **Critically** | Medium |
| **Metric/Target** | < 30 seconds for process restart (e.g., using PM2 or Docker). |
| **Risks** | Extended downtime during peak usage if recovery fails. |

### Table 11: Modular Architecture (NFR-11)
| | |
| :--- | :--- |
| **Requirement Name** | Maintainability |
| **Requirement identifier** | NFR-11 |
| **Description** | The codebase must be organized into independent modules (controllers, routes, services) to allow for easy updates and future extensions. |
| **Critically** | Medium |
| **Metric/Target** | Separation of concerns followed in 100% of the backend logic. |
| **Risks** | Spaghetti code making future updates difficult and error-prone. |

### Table 12: Cross-Browser Compatibility (NFR-12)
| | |
| :--- | :--- |
| **Requirement Name** | Portability |
| **Requirement identifier** | NFR-12 |
| **Description** | The frontend web application must function correctly across all modern web browsers. |
| **Critically** | Medium |
| **Metric/Target** | Support for Chrome (v90+), Safari (v14+), and Edge (latest). |
| **Risks** | Rendering bugs on older or non-standard mobile browsers. |

---

## 8 Preliminary Object-Oriented Domain Analysis

This section presents a structural view of the primary entities within the system.

### 8.1 Class Descriptions

- **User:** Represents the registered farmer. Contains attributes like `userId`, `name`, `email`, and `hashedPassword`. Responsible for authentication.
- **ScanResult:** Represents a single diagnostic event. Contains `scanId`, `timestamp`, `speciesType`, `imageUrl`, and references a `Disease`.
- **Disease:** Represents a specific crop illness. Contains `diseaseName`, `scientificName`, and `confidenceScore`.
- **TreatmentPlan:** Represents the solution. Contains `treatmentId`, `diseaseId`, `description`, `chemicalTreatments`, and `preventiveMeasures`.
- **AIEngine:** A singleton or utility class responsible for loading `.onnx` files, receiving image tensors, and returning prediction arrays.

---

## 9 Operational Scenarios

### Ideal scenario:
When a farmer accesses the Planet Leaf Analyzer, they log into their account. They select the "Tomato" category from the dashboard and use their phone's camera to snap a picture of a leaf with dark spots. The image is uploaded instantly. The Node.js server receives the image, resizes it via Sharp, and feeds it into the `tomato_model.onnx`. Within 2 seconds, the model identifies "Tomato Early Blight" with 98% confidence. The system fetches the corresponding treatment plan from MongoDB and displays a beautiful, glassmorphism-styled results card showing the farmer exactly which fungicide to apply. The scan is saved to the farmer's history for future reference.

### Worst case scenario:
During a major regional outbreak, hundreds of farmers attempt to upload high-resolution 4K images simultaneously. The server's memory spikes as it tries to process multiple ONNX inferences at once. A farmer uploads an image, but due to server load, the inference takes 15 seconds instead of 2. The system's error handling kicks in, queuing the requests to prevent an Out-Of-Memory crash. The farmer sees a "Processing... please wait" spinner. Once the server frees up resources, the inference completes successfully, and the result is delivered. If an image is completely invalid (e.g., a picture of a tractor instead of a leaf), the model returns a low confidence score, and the system prompts the user: "Unable to identify a leaf disease. Please upload a clear picture of the plant leaf."

---

## 10 Preliminary Schedule Adjusted

| Task | Phase Description | Duration |
| :--- | :--- | :--- |
| **1. Requirement Analysis** | Define functional requirements, gather AI models, finalize SRS. | 2 Weeks |
| **2. System Design** | Create UI prototypes (Glassmorphism), design MongoDB schema. | 3 Weeks |
| **3. Model Preparation** | Convert PyTorch models to ONNX, optimize for Node.js. | 3 Weeks |
| **4. Backend Development** | Build Express.js API, implement JWT, integrate ONNX runtime. | 4 Weeks |
| **5. Frontend Development** | Build responsive HTML/CSS/JS interfaces, connect to API. | 3 Weeks |
| **6. Testing & QA** | Integration testing, load testing for memory leaks, UAT. | 2 Weeks |
| **7. Deployment** | Launch on Vercel/Render, configure MongoDB Atlas. | 1 Week |

---

## 11 Preliminary Budget Adjusted

*Note: As an academic/startup project, costs are optimized using cloud services.*

| Cost Category | Estimate Budget (EGP) | Description |
| :--- | :--- | :--- |
| **Development & Technical** | 150,000 EGP | System architecture, API development, ONNX integration. |
| **AI Model Training/Conversion**| 80,000 EGP | Cloud GPU rental (if retraining), model optimization. |
| **Design & UX** | 40,000 EGP | Glassmorphism UI design, responsive layouts. |
| **Infrastructure & Hosting** | 20,000 EGP | Vercel (Frontend), Render Pro (Backend), MongoDB Atlas. |
| **Testing & QA** | 40,000 EGP | Performance testing, agricultural data verification. |
| **Project Management** | 50,000 EGP | Coordination, documentation, compliance. |
| **Emergency Fund** | 40,000 EGP | Unexpected API costs, server upgrades during peaks. |
| **Total Estimated Budget** | **420,000 EGP**| Complete budget for a production-ready agricultural system. |

---

## 12 Appendices

### 12.1 Definitions, Acronyms, Abbreviations
- **API:** Application Programming Interface.
- **JWT:** JSON Web Token, used for secure user authentication.
- **ONNX:** Open Neural Network Exchange, an open-source format for AI models.
- **CNN:** Convolutional Neural Network, the underlying architecture of the image models.
- **Sharp:** A high-performance Node.js image processing library.
- **OOM:** Out of Memory, a critical server error.
- **SRS:** Software Requirements Specification.

### 12.2 Collected material
- ONNX model files for multiple crops (`citrus_model.onnx`, `tomato_model.onnx`, etc.).
- Agricultural treatment databases linking model output indices to real-world pesticide recommendations.
- UI/UX mockups showcasing the Glassmorphism design system.

---
## 13 References
- Egyptian Ministry of Agriculture - Crop Protection Guidelines.
- ONNX Runtime Documentation: `https://onnxruntime.ai/`
- Node.js Official Documentation.
- Express.js and MongoDB API References.

---

## 14 Requirement Patterns

The following 14 requirement patterns have been extracted from Stephen Withall's *Software Requirement Patterns* and specifically applied to the **Planet Leaf Analyzer** project to ensure a comprehensive and robust system design:

1. **User Registration Requirement Pattern** (Access Control): Describes how farmers and agricultural experts register to use the Planet Leaf Analyzer platform, capturing necessary data like farm location and contact details.
2. **Authentication Requirement Pattern** (Access Control): Specifies how users prove their identity (e.g., login with JWT) to securely access their personal farm profiles and scan histories.
3. **Authorization Requirement Pattern** (Access Control): Ensures that regular farmers cannot access the administrative dashboard, which is strictly restricted to experts and admins for updating treatment databases.
4. **Archiving Requirement Pattern** (Information): Defines how historical data (e.g., past leaf scans, diagnoses, and treatments) are archived securely in the MongoDB database for future reference and trend analysis.
5. **Report Requirement Pattern** (Information): Details the requirements for generating regional disease outbreak reports and statistical summaries for agricultural administrators and experts.
6. **Inquiry Requirement Pattern** (Information): Allows farmers to efficiently query the system for specific plant diseases or search the local pesticide and fertilizer directory.
7. **Accessibility Requirement Pattern** (Flexibility): Ensures that the system is accessible to users with different needs, such as supporting Voice-to-Text input for farmers with lower literacy levels or those working in the field.
8. **Availability Requirement Pattern** (Performance): Specifies the system uptime requirements, ensuring the web application and AI model inference are available 24/7 for farmers who need immediate disease analysis.
9. **Scalability Requirement Pattern** (Performance): Defines how the system should handle an increasing number of concurrent image uploads and AI inferences during regional crop disease outbreaks without crashing.
10. **Capacity Requirement Pattern** (Performance): Specifies the storage requirements for saving high-resolution leaf images, user profiles, and MongoDB records over time.
11. **Technology Requirement Pattern** (Fundamental): Defines the specific technical stack required for the system, such as Node.js, Express.js, MongoDB, PyTorch, and ONNX runtime for AI execution.
12. **System Interface Requirement Pattern** (Fundamental): Describes how the Planet Leaf Analyzer integrates with external systems, such as Weather APIs for preventive alerts or GPS services for locating nearby agricultural experts.
13. **Documentation Requirement Pattern** (Fundamental): Requires the creation of user manuals, crop health guides for offline use, and API documentation for both end-users (farmers) and developers.
14. **Multilingual Requirement Pattern** (Flexibility): Ensures the platform supports multiple languages, specifically Arabic and English, to accommodate local Egyptian farmers as well as international agricultural researchers.
