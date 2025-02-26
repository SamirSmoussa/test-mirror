import { TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { SearchEngineService, SearchResult } from './search-engine.service';
import { environment } from '../../../environments/environment';
import { timeout, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

describe('SearchEngineService (Integration)', () => {
    let service: SearchEngineService;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientModule], // Use the actual HttpClientModule for integration tests
        providers: [SearchEngineService]
      });
      service = TestBed.inject(SearchEngineService);
    });
  
    // This test requires a backend to be available
    it('should retrieve search results from the real API', (done) => {
      const searchTerm = 'AI'; // Use a term that's likely to return results
      
      service.search(searchTerm)
        .pipe(
          timeout(10000), // Extend timeout to 10 seconds
          catchError(error => {
            // Fail the test if API is unavailable
            fail(`API request failed: ${error.message}`);
            return of([]); // This won't be reached due to the fail() call above
          })
        )
        .subscribe({
          next: (results: SearchResult[]) => {
            // We can proceed with tests if we get here
            console.log('Got results:', results);
            
            // Fail if no results are returned
            if (results.length === 0) {
              fail('API returned empty results');
            } else {
              // If we have results, verify their structure
              const firstResult = results[0];
              expect(firstResult).toBeDefined();
              
              // Verify the structure of the returned data
              expect(typeof firstResult.route).toBe('string');
              expect(typeof firstResult.title).toBe('string');
              expect(typeof firstResult.description).toBe('string');
              expect(typeof firstResult.snippet).toBe('string');
            }
            done();
          },
          error: (error) => {
            // This will be called if there's an error that isn't caught by the catchError operator
            fail(`Unexpected error: ${error.message}`);
            done();
          }
        });
    });
  });