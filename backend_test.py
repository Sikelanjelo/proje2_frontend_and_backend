#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Airbnb Clone Application
Tests all authentication and listings endpoints with proper error handling.
"""

import requests
import json
import os
from datetime import datetime, date
from typing import Dict, Any, Optional

# Configuration
BACKEND_URL = "https://airbnb-flows.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

# Test credentials from seed data
TEST_USERS = [
    {"email": "sarah@example.com", "password": "password123", "name": "Sarah Johnson"},
    {"email": "michael@example.com", "password": "password123", "name": "Michael Chen"},
    {"email": "john@example.com", "password": "password123", "name": "John Doe"}
]

class BackendTester:
    def __init__(self):
        self.session = requests.Session()
        self.auth_token = None
        self.current_user = None
        self.test_results = []
        
    def log_result(self, test_name: str, success: bool, message: str, details: Any = None):
        """Log test result."""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "details": details
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name} - {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def make_request(self, method: str, endpoint: str, data: Dict = None, headers: Dict = None, auth_required: bool = False) -> requests.Response:
        """Make HTTP request with proper headers."""
        url = f"{API_BASE}{endpoint}"
        request_headers = {"Content-Type": "application/json"}
        
        if headers:
            request_headers.update(headers)
            
        if auth_required and self.auth_token:
            request_headers["Authorization"] = f"Bearer {self.auth_token}"
        
        try:
            if method.upper() == "GET":
                response = self.session.get(url, headers=request_headers, params=data)
            elif method.upper() == "POST":
                response = self.session.post(url, headers=request_headers, json=data)
            elif method.upper() == "PUT":
                response = self.session.put(url, headers=request_headers, json=data)
            elif method.upper() == "DELETE":
                response = self.session.delete(url, headers=request_headers)
            else:
                raise ValueError(f"Unsupported HTTP method: {method}")
                
            return response
        except requests.exceptions.RequestException as e:
            print(f"Request failed: {e}")
            raise
    
    def test_api_health(self):
        """Test basic API connectivity."""
        try:
            response = self.make_request("GET", "/")
            if response.status_code == 200:
                data = response.json()
                self.log_result("API Health Check", True, f"API is running: {data.get('message', 'OK')}")
            else:
                self.log_result("API Health Check", False, f"API returned status {response.status_code}")
        except Exception as e:
            self.log_result("API Health Check", False, f"Failed to connect to API: {str(e)}")
    
    def test_user_registration(self):
        """Test user registration endpoint."""
        test_user = {
            "first_name": "Test",
            "last_name": "User",
            "email": f"testuser_{datetime.now().timestamp()}@example.com",
            "password": "testpassword123",
            "bio": "Test user for API testing",
            "location": "Test City"
        }
        
        try:
            response = self.make_request("POST", "/auth/register", test_user)
            
            if response.status_code == 200:
                data = response.json()
                if "access_token" in data and "user" in data:
                    self.log_result("User Registration", True, "User registered successfully")
                    return data
                else:
                    self.log_result("User Registration", False, "Missing required fields in response", data)
            else:
                self.log_result("User Registration", False, f"Registration failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("User Registration", False, f"Registration request failed: {str(e)}")
        
        return None
    
    def test_user_login(self, email: str, password: str):
        """Test user login endpoint."""
        login_data = {"email": email, "password": password}
        
        try:
            response = self.make_request("POST", "/auth/login", login_data)
            
            if response.status_code == 200:
                data = response.json()
                if "access_token" in data and "user" in data:
                    self.auth_token = data["access_token"]
                    self.current_user = data["user"]
                    self.log_result("User Login", True, f"Login successful for {email}")
                    return data
                else:
                    self.log_result("User Login", False, "Missing required fields in login response", data)
            elif response.status_code == 401:
                self.log_result("User Login", False, "Invalid credentials", response.text)
            else:
                self.log_result("User Login", False, f"Login failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("User Login", False, f"Login request failed: {str(e)}")
        
        return None
    
    def test_invalid_login(self):
        """Test login with invalid credentials."""
        invalid_data = {"email": "invalid@example.com", "password": "wrongpassword"}
        
        try:
            response = self.make_request("POST", "/auth/login", invalid_data)
            
            if response.status_code == 401:
                self.log_result("Invalid Login Test", True, "Correctly rejected invalid credentials")
            else:
                self.log_result("Invalid Login Test", False, f"Expected 401, got {response.status_code}")
        except Exception as e:
            self.log_result("Invalid Login Test", False, f"Invalid login test failed: {str(e)}")
    
    def test_get_current_user(self):
        """Test getting current user profile."""
        if not self.auth_token:
            self.log_result("Get Current User", False, "No auth token available")
            return
        
        try:
            response = self.make_request("GET", "/auth/me", auth_required=True)
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and "email" in data:
                    self.log_result("Get Current User", True, f"Retrieved user profile for {data['email']}")
                    return data
                else:
                    self.log_result("Get Current User", False, "Missing required fields in user profile", data)
            elif response.status_code == 401:
                self.log_result("Get Current User", False, "Authentication failed")
            else:
                self.log_result("Get Current User", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Get Current User", False, f"Get user request failed: {str(e)}")
        
        return None
    
    def test_update_user_profile(self):
        """Test updating user profile."""
        if not self.auth_token:
            self.log_result("Update User Profile", False, "No auth token available")
            return
        
        update_data = {
            "bio": f"Updated bio at {datetime.now().isoformat()}",
            "location": "Updated Location"
        }
        
        try:
            response = self.make_request("PUT", "/auth/me", update_data, auth_required=True)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("bio") == update_data["bio"]:
                    self.log_result("Update User Profile", True, "User profile updated successfully")
                    return data
                else:
                    self.log_result("Update User Profile", False, "Profile not updated correctly", data)
            else:
                self.log_result("Update User Profile", False, f"Update failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Update User Profile", False, f"Update profile request failed: {str(e)}")
        
        return None
    
    def test_logout(self):
        """Test user logout."""
        if not self.auth_token:
            self.log_result("User Logout", False, "No auth token available")
            return
        
        try:
            response = self.make_request("POST", "/auth/logout", auth_required=True)
            
            if response.status_code == 200:
                self.log_result("User Logout", True, "Logout successful")
                # Note: In a real app, the client would remove the token
            else:
                self.log_result("User Logout", False, f"Logout failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("User Logout", False, f"Logout request failed: {str(e)}")
    
    def test_get_listings(self):
        """Test getting all listings."""
        try:
            response = self.make_request("GET", "/listings")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_result("Get Listings", True, f"Retrieved {len(data)} listings")
                    return data
                else:
                    self.log_result("Get Listings", False, "Response is not a list", data)
            else:
                self.log_result("Get Listings", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Get Listings", False, f"Get listings request failed: {str(e)}")
        
        return []
    
    def test_search_listings(self):
        """Test listings search functionality."""
        search_params = {
            "location": "California",
            "adults": 2,
            "children": 0,
            "page": 1,
            "limit": 10
        }
        
        try:
            response = self.make_request("GET", "/listings/search", search_params)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_result("Search Listings", True, f"Search returned {len(data)} results")
                    return data
                else:
                    self.log_result("Search Listings", False, "Search response is not a list", data)
            else:
                self.log_result("Search Listings", False, f"Search failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Search Listings", False, f"Search listings request failed: {str(e)}")
        
        return []
    
    def test_get_specific_listing(self, listings):
        """Test getting a specific listing by ID."""
        if not listings:
            self.log_result("Get Specific Listing", False, "No listings available to test")
            return
        
        listing_id = listings[0]["id"]
        
        try:
            response = self.make_request("GET", f"/listings/{listing_id}")
            
            if response.status_code == 200:
                data = response.json()
                if data.get("id") == listing_id:
                    self.log_result("Get Specific Listing", True, f"Retrieved listing {listing_id}")
                    return data
                else:
                    self.log_result("Get Specific Listing", False, "Listing ID mismatch", data)
            elif response.status_code == 404:
                self.log_result("Get Specific Listing", False, "Listing not found")
            else:
                self.log_result("Get Specific Listing", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Get Specific Listing", False, f"Get specific listing request failed: {str(e)}")
        
        return None
    
    def test_get_nonexistent_listing(self):
        """Test getting a non-existent listing."""
        fake_id = "507f1f77bcf86cd799439011"  # Valid ObjectId format but doesn't exist
        
        try:
            response = self.make_request("GET", f"/listings/{fake_id}")
            
            if response.status_code == 404:
                self.log_result("Get Nonexistent Listing", True, "Correctly returned 404 for non-existent listing")
            else:
                self.log_result("Get Nonexistent Listing", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Get Nonexistent Listing", False, f"Request failed: {str(e)}")
    
    def test_create_listing(self):
        """Test creating a new listing (requires authentication)."""
        if not self.auth_token:
            self.log_result("Create Listing", False, "No auth token available")
            return
        
        listing_data = {
            "title": f"Test Listing {datetime.now().timestamp()}",
            "description": "A beautiful test property for API testing",
            "type": "Entire apartment",
            "location": "Test City, Test State",
            "images": ["https://example.com/image1.jpg"],
            "price": 150.0,
            "guests": 4,
            "bedrooms": 2,
            "bathrooms": 1,
            "amenities": ["WiFi", "Kitchen", "Parking"],
            "rules": ["No smoking", "No pets"]
        }
        
        try:
            response = self.make_request("POST", "/listings", listing_data, auth_required=True)
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and data.get("title") == listing_data["title"]:
                    self.log_result("Create Listing", True, f"Created listing: {data['id']}")
                    return data
                else:
                    self.log_result("Create Listing", False, "Listing not created correctly", data)
            elif response.status_code == 401:
                self.log_result("Create Listing", False, "Authentication failed")
            else:
                self.log_result("Create Listing", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Create Listing", False, f"Create listing request failed: {str(e)}")
        
        return None
    
    def test_update_listing(self, listing):
        """Test updating a listing."""
        if not self.auth_token or not listing:
            self.log_result("Update Listing", False, "No auth token or listing available")
            return
        
        listing_id = listing["id"]
        update_data = {
            "title": f"Updated Test Listing {datetime.now().timestamp()}",
            "price": 175.0
        }
        
        try:
            response = self.make_request("PUT", f"/listings/{listing_id}", update_data, auth_required=True)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("title") == update_data["title"]:
                    self.log_result("Update Listing", True, f"Updated listing {listing_id}")
                    return data
                else:
                    self.log_result("Update Listing", False, "Listing not updated correctly", data)
            elif response.status_code == 403:
                self.log_result("Update Listing", False, "Not authorized to update this listing")
            elif response.status_code == 404:
                self.log_result("Update Listing", False, "Listing not found")
            else:
                self.log_result("Update Listing", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Update Listing", False, f"Update listing request failed: {str(e)}")
        
        return None
    
    def test_delete_listing(self, listing):
        """Test deleting a listing."""
        if not self.auth_token or not listing:
            self.log_result("Delete Listing", False, "No auth token or listing available")
            return
        
        listing_id = listing["id"]
        
        try:
            response = self.make_request("DELETE", f"/listings/{listing_id}", auth_required=True)
            
            if response.status_code == 200:
                self.log_result("Delete Listing", True, f"Deleted listing {listing_id}")
            elif response.status_code == 403:
                self.log_result("Delete Listing", False, "Not authorized to delete this listing")
            elif response.status_code == 404:
                self.log_result("Delete Listing", False, "Listing not found")
            else:
                self.log_result("Delete Listing", False, f"Failed with status {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Delete Listing", False, f"Delete listing request failed: {str(e)}")
    
    def test_unauthorized_access(self):
        """Test accessing protected endpoints without authentication."""
        # Test accessing protected endpoints without token
        protected_endpoints = [
            ("GET", "/auth/me"),
            ("PUT", "/auth/me"),
            ("POST", "/auth/logout"),
            ("POST", "/listings")
        ]
        
        # Temporarily remove auth token
        original_token = self.auth_token
        self.auth_token = None
        
        for method, endpoint in protected_endpoints:
            try:
                response = self.make_request(method, endpoint, {"test": "data"})
                
                if response.status_code == 401:
                    self.log_result(f"Unauthorized Access Test ({method} {endpoint})", True, "Correctly rejected unauthorized request")
                else:
                    self.log_result(f"Unauthorized Access Test ({method} {endpoint})", False, f"Expected 401, got {response.status_code}")
            except Exception as e:
                self.log_result(f"Unauthorized Access Test ({method} {endpoint})", False, f"Request failed: {str(e)}")
        
        # Restore auth token
        self.auth_token = original_token
    
    def run_comprehensive_tests(self):
        """Run all backend API tests."""
        print("🚀 Starting Comprehensive Backend API Testing")
        print("=" * 60)
        
        # 1. Basic connectivity
        self.test_api_health()
        
        # 2. Authentication tests
        print("\n📝 Testing Authentication Endpoints...")
        self.test_user_registration()
        self.test_invalid_login()
        
        # Login with existing user
        login_result = self.test_user_login(TEST_USERS[0]["email"], TEST_USERS[0]["password"])
        if login_result:
            self.test_get_current_user()
            self.test_update_user_profile()
            self.test_logout()
        
        # 3. Listings tests (public access)
        print("\n🏠 Testing Listings Endpoints...")
        listings = self.test_get_listings()
        self.test_search_listings()
        self.test_get_specific_listing(listings)
        self.test_get_nonexistent_listing()
        
        # 4. Authenticated listings tests
        if self.auth_token:
            print("\n🔐 Testing Authenticated Listings Operations...")
            created_listing = self.test_create_listing()
            if created_listing:
                updated_listing = self.test_update_listing(created_listing)
                self.test_delete_listing(updated_listing or created_listing)
        
        # 5. Security tests
        print("\n🔒 Testing Security & Authorization...")
        self.test_unauthorized_access()
        
        # 6. Generate summary
        self.generate_test_summary()
    
    def generate_test_summary(self):
        """Generate and display test summary."""
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result["success"])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests} ✅")
        print(f"Failed: {failed_tests} ❌")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"  • {result['test']}: {result['message']}")
        
        print("\n🎯 CRITICAL ISSUES:")
        critical_failures = [
            result for result in self.test_results 
            if not result["success"] and any(keyword in result["test"].lower() 
            for keyword in ["login", "auth", "api health", "get listings"])
        ]
        
        if critical_failures:
            for failure in critical_failures:
                print(f"  🚨 {failure['test']}: {failure['message']}")
        else:
            print("  ✅ No critical issues found!")

def main():
    """Main test execution function."""
    print("🧪 Airbnb Clone Backend API Testing Suite")
    print(f"🌐 Testing API at: {BACKEND_URL}")
    print(f"📅 Test started at: {datetime.now().isoformat()}")
    
    tester = BackendTester()
    tester.run_comprehensive_tests()
    
    return tester.test_results

if __name__ == "__main__":
    main()