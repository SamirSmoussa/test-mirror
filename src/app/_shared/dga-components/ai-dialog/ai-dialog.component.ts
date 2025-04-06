import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, AfterViewChecked, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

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
  en = $localize`:@@en:en`
  
  userPrompt = ''; // This will bind to our input field
  isLoading = false; // Controls loading state
  chatHistory: ChatMessage[] = [];
  // apiEndpoint = 'http://localhost:4200/api/chat'; // Replace with your actual API endpoint
  apiEndpoint = environment.LLMEngineEndpoint; 
  
  // Initialize userChat with empty arrays
  userChat: Chat = {
    user: [],
    model: []
  };

    // Add a flag to track when we should scroll to bottom
    private shouldScrollToBottom = false;

  ngOnChanges(changes: SimpleChanges): void {
    // Check if isOpen has changed and is now true
    if (changes['isOpen'] && changes['isOpen'].currentValue === true) {
      this.resetChat();
    }
    // console.log(this.currentReport);
    // console.log(this.currentReport.description.length);
  }


   // Reset chat history when dialog opens
   resetChat(): void {
    this.userChat = {
      user: [],
      model: []
    };
    this.chatHistory = [];
    this.userPrompt = '';
    this.isLoading = false;
  }

  constructor(private http: HttpClient) {}
  
  ngAfterViewChecked() {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }
  
  scrollToBottom(): void {
    if (this.chatContainer) {
      const element = this.chatContainer.nativeElement;
      element.scrollTop = element.scrollHeight;
    }
  }
  
  formatMessageText(text: string): String {
    // Convert line breaks to <br> tags for proper HTML display
    // return text ? text.replace(/\n/g, '<br>') : '';
    if (!text) return '';
  
    // Step 1: Replace line breaks with <br> tags
    let formattedText = text.replace(/\n/g, '<br>');
    
    // Step 2: Format markdown-style text
    // Bold: **text** or __text__
    formattedText = formattedText.replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>');
    
    // Italic: *text* or _text_
    formattedText = formattedText.replace(/(\*|_)(.*?)\1/g, '<em>$2</em>');
    
    // Code blocks with syntax highlighting: ```language code```
    formattedText = formattedText.replace(/```(\w*)\n([\s\S]*?)\n```/g, 
      '<pre class="code-block"><code class="language-$1">$2</code></pre>');
    
    // Inline code: `code`
    formattedText = formattedText.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Links: [text](url)
    formattedText = formattedText.replace(/\[([^\]]+)\]\(([^)]+)\)/g, 
      '<a href="$2" target="_blank" class="text-Robin_Egg_Blue-Normal">$1</a>');
    
    // Lists: convert "- item" to bullet points
    formattedText = formattedText.replace(/(?:^|\<br\>)- (.*?)(?=<br>|$)/g, 
      '<br>• $1');

    return formattedText;
    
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

    this.shouldScrollToBottom = true;
    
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
        // setTimeout(() => this.scrollToBottom(), 100);
        // console.log(response.response);
        this.shouldScrollToBottom = true;
      },
      error: (error) => {
        console.error('API request failed:', error);
        
        // Add error message to model responses
        this.userChat.model.push("Sorry, I couldn't process your request. Please try again later.");
        
        this.isLoading = false;
        // setTimeout(() => this.scrollToBottom(), 100);
        this.shouldScrollToBottom = true;
      }
    });
  }
}