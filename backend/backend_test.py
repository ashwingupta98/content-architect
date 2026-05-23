"""Comprehensive backend API tests for Omni-Channel Content Architect."""
import requests
import sys
import time
from datetime import datetime

# Public endpoint from frontend/.env
BASE_URL = "https://brand-voice-hub-8.preview.emergentagent.com/api"

class ContentArchitectTester:
    def __init__(self):
        self.base_url = BASE_URL
        self.tests_run = 0
        self.tests_passed = 0
        self.brand_profile_id = None
        self.content_ids = {}
        self.errors = []

    def log(self, msg, level="INFO"):
        """Log test messages."""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {msg}")

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None, timeout=135):
        """Run a single API test."""
        url = f"{self.base_url}{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        self.tests_run += 1
        self.log(f"Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=timeout)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=timeout)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=timeout)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=timeout)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                self.log(f"✅ PASSED - {name} (Status: {response.status_code})", "PASS")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json()
                    error_msg += f" - {error_detail}"
                except:
                    error_msg += f" - {response.text[:200]}"
                self.log(f"❌ FAILED - {name}: {error_msg}", "FAIL")
                self.errors.append({"test": name, "error": error_msg})
                return False, {}

        except requests.exceptions.Timeout:
            error_msg = f"Request timed out after {timeout}s"
            self.log(f"❌ FAILED - {name}: {error_msg}", "FAIL")
            self.errors.append({"test": name, "error": error_msg})
            return False, {}
        except Exception as e:
            error_msg = f"Exception: {str(e)}"
            self.log(f"❌ FAILED - {name}: {error_msg}", "FAIL")
            self.errors.append({"test": name, "error": error_msg})
            return False, {}

    def test_health(self):
        """Test GET /api/ health check."""
        self.log("\n=== HEALTH CHECK ===", "SECTION")
        success, response = self.run_test(
            "Health check",
            "GET",
            "/",
            200
        )
        if success:
            if response.get("name") == "Omni-Channel Content Architect" and response.get("status") == "ok":
                self.log("✓ Health check response valid", "INFO")
            else:
                self.log(f"⚠ Health check response unexpected: {response}", "WARN")
        return success

    def test_stats(self):
        """Test GET /api/stats."""
        self.log("\n=== STATS ENDPOINT ===", "SECTION")
        success, response = self.run_test(
            "Dashboard stats",
            "GET",
            "/stats",
            200
        )
        if success:
            required_fields = ["total_content", "monthly_total", "weekly_total", "daily_total", "targets", "by_channel"]
            missing = [f for f in required_fields if f not in response]
            if missing:
                self.log(f"⚠ Missing fields in stats: {missing}", "WARN")
            else:
                self.log("✓ Stats response has all required fields", "INFO")
                # Check targets structure
                targets = response.get("targets", {})
                if "blog_month" in targets and "email_week" in targets and "social_day" in targets:
                    self.log("✓ Targets structure valid", "INFO")
        return success

    def test_recent(self):
        """Test GET /api/recent."""
        self.log("\n=== RECENT CONTENT ===", "SECTION")
        success, response = self.run_test(
            "Recent content (limit=8)",
            "GET",
            "/recent",
            200,
            params={"limit": 8}
        )
        if success and isinstance(response, list):
            self.log(f"✓ Recent content returned {len(response)} items", "INFO")
        return success

    def test_brand_profiles_crud(self):
        """Test Brand Profiles CRUD operations."""
        self.log("\n=== BRAND PROFILES CRUD ===", "SECTION")
        
        # Create brand profile
        brand_data = {
            "name": f"Test Brand {int(time.time())}",
            "voice_descriptors": ["professional", "friendly", "data-driven"],
            "audience": "B2B SaaS decision makers",
            "do_list": ["Use data to support claims", "Keep tone conversational"],
            "dont_list": ["Avoid jargon", "Don't oversell"],
            "tone_examples": "Think Stripe's blog meets HubSpot's approachability"
        }
        success, response = self.run_test(
            "Create brand profile",
            "POST",
            "/brand-profiles",
            200,
            data=brand_data
        )
        if success and "id" in response:
            self.brand_profile_id = response["id"]
            self.log(f"✓ Brand profile created with ID: {self.brand_profile_id}", "INFO")
        else:
            self.log("⚠ Failed to create brand profile", "WARN")
            return False

        # List brand profiles
        success, response = self.run_test(
            "List brand profiles",
            "GET",
            "/brand-profiles",
            200
        )
        if success and isinstance(response, list):
            self.log(f"✓ Listed {len(response)} brand profiles", "INFO")

        # Get single brand profile
        success, response = self.run_test(
            "Get brand profile by ID",
            "GET",
            f"/brand-profiles/{self.brand_profile_id}",
            200
        )
        if success:
            self.log("✓ Retrieved brand profile by ID", "INFO")

        # Update brand profile
        update_data = {
            "name": f"Updated Test Brand {int(time.time())}",
            "audience": "Updated audience"
        }
        success, response = self.run_test(
            "Update brand profile",
            "PUT",
            f"/brand-profiles/{self.brand_profile_id}",
            200,
            data=update_data
        )
        if success:
            self.log("✓ Updated brand profile", "INFO")

        return True

    def test_blog_generation(self):
        """Test POST /api/generate/blog."""
        self.log("\n=== BLOG GENERATION ===", "SECTION")
        blog_data = {
            "topic": "AI-powered content marketing automation",
            "audience": "Marketing directors at mid-size B2B companies",
            "tone": "Professional yet approachable",
            "cta": "Book a demo",
            "notes": "Focus on ROI and time savings",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate blog post",
            "POST",
            "/generate/blog",
            200,
            data=blog_data,
            timeout=90
        )
        if success:
            # Check required fields
            required = ["body", "calendar", "meta", "saved_id"]
            missing = [f for f in required if f not in response]
            if missing:
                self.log(f"⚠ Missing fields in blog response: {missing}", "WARN")
            else:
                self.log("✓ Blog response has all required fields", "INFO")
                # Check for H1, Meta Title, Meta Description
                body = response.get("body", "")
                if "# " in body:
                    self.log("✓ Blog contains H1 heading", "INFO")
                meta = response.get("meta", {})
                if "meta_title" in meta and "meta_description" in meta:
                    self.log("✓ Blog has SEO meta fields", "INFO")
                calendar = response.get("calendar", {})
                if calendar:
                    self.log("✓ Blog has Content Calendar block", "INFO")
                saved_id = response.get("saved_id")
                if saved_id:
                    self.content_ids["blog"] = saved_id
                    self.log(f"✓ Blog saved with ID: {saved_id}", "INFO")
        return success

    def test_email_generation(self):
        """Test POST /api/generate/email-sequence."""
        self.log("\n=== EMAIL SEQUENCE GENERATION ===", "SECTION")
        email_data = {
            "goal": "Nurture trial users to paid conversion",
            "audience": "Free trial users (day 3-7)",
            "num_emails": 3,
            "notes": "Focus on value realization and social proof",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate email sequence",
            "POST",
            "/generate/email-sequence",
            200,
            data=email_data,
            timeout=90
        )
        if success:
            body = response.get("body", "")
            # Check for 3 emails with Subject Line A/B, Preview Text, Body Copy, CTA
            if "### Email" in body and "Subject Line A" in body and "Subject Line B" in body:
                self.log("✓ Email sequence contains multiple emails with A/B subject lines", "INFO")
            if "Preview Text" in body and "Body Copy" in body and "CTA" in body:
                self.log("✓ Email sequence has required components", "INFO")
            calendar = response.get("calendar", {})
            if calendar:
                self.log("✓ Email sequence has Content Calendar block", "INFO")
            saved_id = response.get("saved_id")
            if saved_id:
                self.content_ids["email"] = saved_id
                self.log(f"✓ Email sequence saved with ID: {saved_id}", "INFO")
        return success

    def test_social_generation(self):
        """Test POST /api/generate/social."""
        self.log("\n=== SOCIAL POST GENERATION ===", "SECTION")
        social_data = {
            "platform": "LinkedIn",
            "message": "Announcing our new AI content generation feature",
            "tone": "Excited but professional",
            "notes": "Include stats on time savings",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate social post (LinkedIn)",
            "POST",
            "/generate/social",
            200,
            data=social_data,
            timeout=90
        )
        if success:
            body = response.get("body", "")
            # Check for Character Count, hashtags, Visual Asset Suggestion
            if "Character Count" in body:
                self.log("✓ Social post contains character count", "INFO")
            if "#" in body:
                self.log("✓ Social post contains hashtags", "INFO")
            if "Visual Asset" in body:
                self.log("✓ Social post has visual asset suggestion", "INFO")
            calendar = response.get("calendar", {})
            if calendar:
                self.log("✓ Social post has Content Calendar block", "INFO")
            saved_id = response.get("saved_id")
            if saved_id:
                self.content_ids["social"] = saved_id
                self.log(f"✓ Social post saved with ID: {saved_id}", "INFO")
        return success

    def test_ad_generation(self):
        """Test POST /api/generate/ad-copy."""
        self.log("\n=== AD COPY GENERATION ===", "SECTION")
        ad_data = {
            "platform": "Google Ads",
            "product": "AI Content Marketing Platform",
            "value_prop": "Generate months of content in minutes",
            "audience": "Marketing teams at B2B SaaS companies",
            "num_variations": 3,
            "notes": "Emphasize time savings and ROI",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate ad copy (Google Ads, 3 variations)",
            "POST",
            "/generate/ad-copy",
            200,
            data=ad_data,
            timeout=90
        )
        if success:
            body = response.get("body", "")
            # Check for 3 variations with Headline, Description, CTA
            variation_count = body.count("### Variation")
            if variation_count >= 3:
                self.log(f"✓ Ad copy contains {variation_count} variations", "INFO")
            if "Headline" in body and "Description" in body and "CTA" in body:
                self.log("✓ Ad variations have required components", "INFO")
            calendar = response.get("calendar", {})
            if calendar:
                self.log("✓ Ad copy has Content Calendar block", "INFO")
            saved_id = response.get("saved_id")
            if saved_id:
                self.content_ids["ad"] = saved_id
                self.log(f"✓ Ad copy saved with ID: {saved_id}", "INFO")
        return success

    def test_landing_page_generation(self):
        """Test POST /api/generate/landing-page."""
        self.log("\n=== LANDING PAGE GENERATION ===", "SECTION")
        landing_data = {
            "features": "AI content generation, brand voice consistency, multi-channel support, analytics",
            "audience": "Marketing teams at growth-stage B2B companies",
            "goal": "Drive demo bookings",
            "notes": "Emphasize ease of use and quick ROI",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate landing page",
            "POST",
            "/generate/landing-page",
            200,
            data=landing_data,
            timeout=90
        )
        if success:
            body = response.get("body", "")
            # Check for required sections
            required_sections = ["## Hero Section", "## Social Proof", "## Benefits", "## Final CTA"]
            found_sections = [s for s in required_sections if s in body]
            if len(found_sections) == len(required_sections):
                self.log(f"✓ Landing page has all required sections: {found_sections}", "INFO")
            else:
                missing = [s for s in required_sections if s not in found_sections]
                self.log(f"⚠ Landing page missing sections: {missing}", "WARN")
            calendar = response.get("calendar", {})
            if calendar:
                self.log("✓ Landing page has Content Calendar block", "INFO")
            saved_id = response.get("saved_id")
            if saved_id:
                self.content_ids["landing-page"] = saved_id
                self.log(f"✓ Landing page saved with ID: {saved_id}", "INFO")
        return success

    def test_case_study_generation(self):
        """Test POST /api/generate/case-study."""
        self.log("\n=== CASE STUDY GENERATION ===", "SECTION")
        case_data = {
            "client": "TechCorp Inc.",
            "problem": "Manual content creation taking 40+ hours per week",
            "solution": "Implemented AI content platform with brand voice training",
            "results": "Reduced content creation time by 85%, increased output by 300%",
            "notes": "Focus on quantifiable ROI",
            "brand_profile_id": self.brand_profile_id,
            "save": True
        }
        success, response = self.run_test(
            "Generate case study",
            "POST",
            "/generate/case-study",
            200,
            data=case_data,
            timeout=90
        )
        if success:
            body = response.get("body", "")
            # Check for required sections
            required_sections = [
                "## Executive Summary",
                "## The Challenge",
                "## The Strategy",
                "## The Implementation",
                "## The ROI"
            ]
            found_sections = [s for s in required_sections if s in body]
            if len(found_sections) >= 4:  # Allow some flexibility
                self.log(f"✓ Case study has required sections ({len(found_sections)}/5)", "INFO")
            else:
                self.log(f"⚠ Case study has only {len(found_sections)}/5 required sections", "WARN")
            calendar = response.get("calendar", {})
            if calendar:
                self.log("✓ Case study has Content Calendar block", "INFO")
            saved_id = response.get("saved_id")
            if saved_id:
                self.content_ids["case-study"] = saved_id
                self.log(f"✓ Case study saved with ID: {saved_id}", "INFO")
        return success

    def test_performance_review(self):
        """Test POST /api/analyze/performance."""
        self.log("\n=== PERFORMANCE REVIEW ===", "SECTION")
        metrics_text = """
        Monthly Performance Metrics:
        - Blog posts: 12 published, avg. 2,500 views, 3.2% CTR
        - Email campaigns: 4 sent, 28% open rate, 4.1% click rate
        - Social posts: 45 published, 12K impressions, 2.8% engagement
        - Paid ads: $5K spend, 450 conversions, $11.11 CPA
        - Landing pages: 3 active, 8.5% conversion rate
        
        Top performers:
        - "AI Content Marketing Guide" blog: 8,500 views, 5.2% CTR
        - Email subject "Your trial ends tomorrow" - 42% open rate
        
        Underperformers:
        - LinkedIn posts averaging 1.2% engagement (below 2.5% target)
        - Google Ads CTR at 1.8% (industry avg 3.2%)
        """
        review_data = {
            "metrics": metrics_text,
            "save": True
        }
        success, response = self.run_test(
            "Analyze performance metrics",
            "POST",
            "/analyze/performance",
            200,
            data=review_data,
            timeout=90
        )
        if success:
            analysis = response.get("analysis_markdown", "")
            # Check for required sections (NO Content Calendar for performance review)
            required_sections = [
                "## Top Performers",
                "## Underperformers",
                "## A/B Test Suggestions",
                "## Recommended Actions"
            ]
            found_sections = [s for s in required_sections if s in analysis]
            if len(found_sections) == len(required_sections):
                self.log(f"✓ Performance review has all required sections", "INFO")
            else:
                missing = [s for s in required_sections if s not in found_sections]
                self.log(f"⚠ Performance review missing sections: {missing}", "WARN")
            # Verify NO Content Calendar in performance review
            if "## Content Calendar" not in analysis:
                self.log("✓ Performance review correctly has NO Content Calendar block", "INFO")
            else:
                self.log("⚠ Performance review incorrectly contains Content Calendar block", "WARN")
        return success

    def test_library_operations(self):
        """Test Content Library CRUD operations."""
        self.log("\n=== CONTENT LIBRARY OPERATIONS ===", "SECTION")
        
        # List all content
        success, response = self.run_test(
            "List all content",
            "GET",
            "/content",
            200
        )
        if success and isinstance(response, list):
            self.log(f"✓ Listed {len(response)} content pieces", "INFO")

        # List with channel filter
        success, response = self.run_test(
            "List content (filter by blog channel)",
            "GET",
            "/content",
            200,
            params={"channel": "blog"}
        )
        if success:
            self.log(f"✓ Filtered content by channel: {len(response)} blogs", "INFO")

        # List with status filter
        success, response = self.run_test(
            "List content (filter by draft status)",
            "GET",
            "/content",
            200,
            params={"status": "draft"}
        )
        if success:
            self.log(f"✓ Filtered content by status: {len(response)} drafts", "INFO")

        # List with brand filter
        if self.brand_profile_id:
            success, response = self.run_test(
                "List content (filter by brand profile)",
                "GET",
                "/content",
                200,
                params={"brand_profile_id": self.brand_profile_id}
            )
            if success:
                self.log(f"✓ Filtered content by brand: {len(response)} pieces", "INFO")

        # Search content
        success, response = self.run_test(
            "Search content (keyword: AI)",
            "GET",
            "/content",
            200,
            params={"search": "AI"}
        )
        if success:
            self.log(f"✓ Searched content: {len(response)} results", "INFO")

        # Get single content piece
        if "blog" in self.content_ids:
            content_id = self.content_ids["blog"]
            success, response = self.run_test(
                "Get content by ID",
                "GET",
                f"/content/{content_id}",
                200
            )
            if success:
                self.log("✓ Retrieved content by ID", "INFO")

            # Update content
            update_data = {
                "title": "Updated Blog Title",
                "status": "ready",
                "publish_date": "2025-09-01"
            }
            success, response = self.run_test(
                "Update content",
                "PUT",
                f"/content/{content_id}",
                200,
                data=update_data
            )
            if success:
                self.log("✓ Updated content piece", "INFO")

            # Regenerate content
            success, response = self.run_test(
                "Regenerate content",
                "POST",
                f"/content/{content_id}/regenerate",
                200,
                timeout=90
            )
            if success:
                self.log("✓ Regenerated content with original inputs", "INFO")

        return True

    def test_delete_operations(self):
        """Test delete operations (cleanup)."""
        self.log("\n=== CLEANUP (DELETE OPERATIONS) ===", "SECTION")
        
        # Delete content pieces
        for channel, content_id in self.content_ids.items():
            success, response = self.run_test(
                f"Delete {channel} content",
                "DELETE",
                f"/content/{content_id}",
                200
            )
            if success:
                self.log(f"✓ Deleted {channel} content", "INFO")

        # Delete brand profile
        if self.brand_profile_id:
            success, response = self.run_test(
                "Delete brand profile",
                "DELETE",
                f"/brand-profiles/{self.brand_profile_id}",
                200
            )
            if success:
                self.log("✓ Deleted brand profile", "INFO")

        return True

    def run_all_tests(self):
        """Run all backend tests."""
        self.log("\n" + "="*80, "SECTION")
        self.log("OMNI-CHANNEL CONTENT ARCHITECT - BACKEND API TESTS", "SECTION")
        self.log("="*80 + "\n", "SECTION")
        
        start_time = time.time()
        
        # Run tests in order
        self.test_health()
        self.test_stats()
        self.test_recent()
        self.test_brand_profiles_crud()
        
        # Generation tests (these take longer due to LLM calls)
        self.test_blog_generation()
        self.test_email_generation()
        self.test_social_generation()
        self.test_ad_generation()
        self.test_landing_page_generation()
        self.test_case_study_generation()
        
        # Performance review
        self.test_performance_review()
        
        # Library operations
        self.test_library_operations()
        
        # Cleanup
        self.test_delete_operations()
        
        elapsed = time.time() - start_time
        
        # Print summary
        self.log("\n" + "="*80, "SECTION")
        self.log("TEST SUMMARY", "SECTION")
        self.log("="*80, "SECTION")
        self.log(f"Total tests run: {self.tests_run}", "INFO")
        self.log(f"Tests passed: {self.tests_passed}", "INFO")
        self.log(f"Tests failed: {self.tests_run - self.tests_passed}", "INFO")
        self.log(f"Success rate: {(self.tests_passed/self.tests_run*100):.1f}%", "INFO")
        self.log(f"Total time: {elapsed:.1f}s", "INFO")
        
        if self.errors:
            self.log("\n=== FAILED TESTS ===", "SECTION")
            for err in self.errors:
                self.log(f"❌ {err['test']}: {err['error']}", "FAIL")
        
        return 0 if self.tests_passed == self.tests_run else 1


def main():
    tester = ContentArchitectTester()
    return tester.run_all_tests()


if __name__ == "__main__":
    sys.exit(main())
