import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ConfigurationServiceService } from '../../service/ConfigurationService/configuration-service.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-configuration-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './configuration-display.component.html',
  styleUrl: './configuration-display.component.css'
})
export class ConfigurationDisplayComponent implements OnInit{
  configuration: any;
  errorMessage: string = 'kjl';


  constructor(private configService: ConfigurationServiceService) {}

  ngOnInit(): void {
    this.configService.getConfiguration().subscribe((data) => {
      this.configuration = data;
    });

  }
}
