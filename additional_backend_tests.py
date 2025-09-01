#!/usr/bin/env python3
"""
Additional Backend API Tests for Edge Cases and Error Handling
"""

import requests
import json
from datetime import datetime, date

# Configuration
BACKEND_URL = "https://airbnb-flows.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

def test_database_connection():
    """Test if MongoDB connection is working by checking data persistence."""
    print("🔍 Testing Database Connection and Data Persistence...")
    
    # Test status endpoint that uses database
    try:
        response = requests.post(f"{API_BASE}/status", 
                               json={"client_name": "test_client"},
                               headers={"Content-Type": "application/json"})
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Database Write Test: Created status check with ID {data.get('id')}")
            
            # Test reading back
            get_response = requests.get(f"{API_BASE}/status")
            if get_response.status_code == 200:
                status_list = get_response.json()
                print(f"✅ Database Read Test: Retrieved {len(status_list)} status checks")
                return True
            else:
                print(f"❌ Database Read Test Failed: {get_response.status_code}")
        else:
            print(f"❌ Database Write Test Failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Database Connection Test Failed: {e}")
    
    return False

def test_search_edge_cases():
    """Test search functionality with edge cases."""
    print("\n🔍 Testing Search Edge Cases...")
    
    test_cases = [
        {"location": "", "adults": 1},  # Empty location
        {"location": "NonexistentPlace", "adults": 1},  # Non-existent location
        {"adults": 0, "children": 0},  # Zero guests
        {"adults": 100},  # Very high guest count
        {"location": "California", "adults": 1, "page": 999},  # High page number
    ]
    
    for i, params in enumerate(test_cases):
        try:
            response = requests.get(f"{API_BASE}/listings/search", params=params)
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Search Edge Case {i+1}: Returned {len(data)} results")
            else:
                print(f"❌ Search Edge Case {i+1}: Status {response.status_code}")
        except Exception as e:
            print(f"❌ Search Edge Case {i+1}: {e}")

def test_invalid_listing_ids():
    """Test listing endpoints with invalid IDs."""
    print("\n🔍 Testing Invalid Listing ID Handling...")
    
    invalid_ids = [
        "invalid_id",  # Invalid format
        "123",  # Too short
        "507f1f77bcf86cd799439999",  # Valid format but doesn't exist
        "",  # Empty ID
    ]
    
    for invalid_id in invalid_ids:
        try:
            response = requests.get(f"{API_BASE}/listings/{invalid_id}")
            if response.status_code in [400, 404]:
                print(f"✅ Invalid ID '{invalid_id}': Correctly returned {response.status_code}")
            else:
                print(f"❌ Invalid ID '{invalid_id}': Unexpected status {response.status_code}")
        except Exception as e:
            print(f"❌ Invalid ID '{invalid_id}': {e}")

def test_malformed_requests():
    """Test API with malformed requests."""
    print("\n🔍 Testing Malformed Request Handling...")
    
    # Test registration with missing fields
    try:
        response = requests.post(f"{API_BASE}/auth/register", 
                               json={"email": "test@example.com"},  # Missing required fields
                               headers={"Content-Type": "application/json"})
        if response.status_code == 422:  # Validation error
            print("✅ Registration with missing fields: Correctly rejected")
        else:
            print(f"❌ Registration with missing fields: Status {response.status_code}")
    except Exception as e:
        print(f"❌ Registration test failed: {e}")
    
    # Test login with invalid email format
    try:
        response = requests.post(f"{API_BASE}/auth/login", 
                               json={"email": "invalid-email", "password": "test"},
                               headers={"Content-Type": "application/json"})
        if response.status_code == 422:  # Validation error
            print("✅ Login with invalid email: Correctly rejected")
        else:
            print(f"❌ Login with invalid email: Status {response.status_code}")
    except Exception as e:
        print(f"❌ Login validation test failed: {e}")

def test_cors_headers():
    """Test CORS headers are properly set."""
    print("\n🔍 Testing CORS Configuration...")
    
    try:
        response = requests.options(f"{API_BASE}/listings")
        headers = response.headers
        
        if 'Access-Control-Allow-Origin' in headers:
            print(f"✅ CORS Headers Present: {headers.get('Access-Control-Allow-Origin')}")
        else:
            print("❌ CORS Headers Missing")
            
        # Test actual CORS with a simple GET request
        response = requests.get(f"{API_BASE}/listings")
        if 'Access-Control-Allow-Origin' in response.headers:
            print("✅ CORS Working on GET requests")
        else:
            print("❌ CORS Not working on GET requests")
            
    except Exception as e:
        print(f"❌ CORS test failed: {e}")

def test_rate_limiting_behavior():
    """Test API behavior under multiple rapid requests."""
    print("\n🔍 Testing API Performance Under Load...")
    
    import time
    start_time = time.time()
    successful_requests = 0
    
    # Make 10 rapid requests
    for i in range(10):
        try:
            response = requests.get(f"{API_BASE}/listings", timeout=5)
            if response.status_code == 200:
                successful_requests += 1
        except Exception:
            pass
    
    end_time = time.time()
    duration = end_time - start_time
    
    print(f"✅ Performance Test: {successful_requests}/10 requests successful in {duration:.2f}s")
    if duration < 10:  # Should complete within 10 seconds
        print("✅ API Performance: Good response times")
    else:
        print("⚠️ API Performance: Slow response times")

def main():
    """Run additional backend tests."""
    print("🧪 Additional Backend API Testing Suite")
    print("=" * 60)
    
    test_database_connection()
    test_search_edge_cases()
    test_invalid_listing_ids()
    test_malformed_requests()
    test_cors_headers()
    test_rate_limiting_behavior()
    
    print("\n" + "=" * 60)
    print("✅ Additional Testing Complete")

if __name__ == "__main__":
    main()