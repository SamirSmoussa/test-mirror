import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface Chat {
  user: string[],
  model: string[]
}

@Component({
  selector: 'app-ai-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './ai-dialog.component.html',
  styleUrls: ['./ai-dialog.component.scss']
})
export class AiDialogComponent implements AfterViewChecked {
  @Input() isOpen = false;
  @Input() currentReport: any = null;
  @Output() close = new EventEmitter<void>();
  @ViewChild('chatContainer') chatContainer?: ElementRef;
  
  userPrompt = ''; // This will bind to our input field
  isLoading = false; // Controls loading state
  chatHistory: ChatMessage[] = [];
  apiEndpoint = 'http://localhost:4200/api/chat'; // Replace with your actual API endpoint
  
  // Initialize userChat with empty arrays
  userChat: Chat = {
    user: [],
    model: []
  };

  constructor(private http: HttpClient) {}
  
  ngAfterViewChecked() {
    this.scrollToBottom();
  }
  
  scrollToBottom(): void {
    if (this.chatContainer) {
      const element = this.chatContainer.nativeElement;
      element.scrollTop = element.scrollHeight;
    }
  }
  
  formatMessageText(text: string): string {
    // Convert line breaks to <br> tags for proper HTML display
    return text ? text.replace(/\n/g, '<br>') : '';
  }
  
  get reportContext(): string {
    return this.currentReport ? this.currentReport.description : 'James';
  }
  
  get reportType(): string {
    return this.currentReport ? this.currentReport.title : '';
  }
  
  closeDialog(): void {
    this.close.emit();
  }
  
  closeOnBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('backdrop')) {
      this.closeDialog();
    }
  }
  
  sendApiRequest(): void {
    // Don't proceed if input is empty or already loading
    if (!this.userPrompt.trim() || this.isLoading) {
      return;
    }
    
    // Add user message to local array
    this.userChat.user.push(this.userPrompt);
    
    // Set loading state to true
    this.isLoading = true;
    
    // Prepare request body
    const requestBody = {
      prompt: this.userPrompt,
      url: this.currentReport?.fileUrl,
      history: this.chatHistory
    };
    
    // Clear the input
    const sentPrompt = this.userPrompt;
    this.userPrompt = '';
    
    // Send API request
    this.http.post<any>(this.apiEndpoint, requestBody).subscribe({
      next: (response) => {
        // Update chatHistory from API response
        if (response.history) {
          this.chatHistory = response.history;
        }
        
        // Add model response to userChat array
        this.userChat.model.push(response.response);
        
        this.isLoading = false;
        setTimeout(() => this.scrollToBottom(), 100);
        console.log(response.response);
      },
      error: (error) => {
        console.error('API request failed:', error);
        
        // Add error message to model responses
        this.userChat.model.push("Sorry, I couldn't process your request. Please try again later.");
        
        this.isLoading = false;
        setTimeout(() => this.scrollToBottom(), 100);
      }
    });
  }
}