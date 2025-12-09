export interface User {
    user_id?: number;
    username: string;      // The username provided by the user
    email: string;         // The email provided by the user
    password: string;      // The password provided by the user
    role?: 'buyer' | 'performer' | 'admin'; // Optional role; defaults to 'buyer' if not provided
  }
  
  export interface Performer {
    performer_id?: number;   
    request_id?:number;
    user_id: number;                 // Link to the user ID (foreign key)
    stage_name: string;              // Performer’s stage name
    genre: string;                   // Genre of performance (e.g., Music, Dance)
    bio: string;                     // Bio or description of the performer
    social_media_links: string[];    // Array of links to the performer’s social media profiles
    experience: string;              // Detailed experience of the performer
    performance_history: string;     // Previous performances (optional, can be an empty string)
    request_status: 'pending' | 'rejected' | 'accepted'; // Status of the request
    rejection_reason?: string;       // Reason for rejection if status is 'rejected'
    created_at?: string;             // Timestamp for when the request was created (optional)
    updated_at?: string;             // Timestamp for the last update (optional)
  }
  

  export interface LoginResponse {
    success: boolean;
    user: User | null;
    message : string;
  }

