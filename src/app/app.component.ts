import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Import ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  netflixData: any[] = [];
  headers: string[] = [];
  errorMessage: string = '';

  // 2. Inject ChangeDetectorRef in the constructor
  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    console.log("Requesting data..."); // Debug log

    this.http.get<any[]>('http://127.0.0.1:5000/api/netflix')
      .subscribe({
        next: (data) => {
          console.log("Data Received:", data.length, "rows"); // Debug log
          
          this.netflixData = data;
          
          if (data.length > 0) {
            this.headers = Object.keys(data[0]);
          }

          // 3. FORCE the UI to update immediately
          this.cd.detectChanges(); 
        },
        error: (err) => {
          console.error("Error:", err);
          this.errorMessage = "Could not load data. Check console.";
          this.cd.detectChanges(); // Force update on error too
        }
      });
  }
}