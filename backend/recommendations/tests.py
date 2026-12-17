from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Recommendation

User = get_user_model()


class RecommendationDecisionTests(APITestCase):
    def setUp(self):
        self.ceo = User.objects.create_user(
            username="ceo_rec",
            email="ceo_rec@test.com",
            password="Password123!",
            role="ceo",
            first_name="CEO",
        )
        self.rec = Recommendation.objects.create(
            title="Move engineers to Project Atlas",
            problem="Atlas is behind schedule",
            evidence="Sprint velocity dropped 20%",
            action="Reassign 2 engineers",
            impact="Recovers 1 sprint",
            confidence="High",
        )
        self.client.force_authenticate(user=self.ceo)

    def test_can_set_accepted_to_review_dismissed_and_undo(self):
        url = reverse("recommendation-decision", kwargs={"pk": self.rec.pk})

        res_accept = self.client.patch(url, {"status": "Accepted"}, format="json")
        self.assertEqual(res_accept.status_code, status.HTTP_200_OK)
        self.assertEqual(res_accept.data["status"], "Accepted")

        res_review = self.client.patch(url, {"status": "To Review"}, format="json")
        self.assertEqual(res_review.status_code, status.HTTP_200_OK)
        self.assertEqual(res_review.data["status"], "To Review")

        res_dismiss = self.client.patch(url, {"status": "Dismissed"}, format="json")
        self.assertEqual(res_dismiss.status_code, status.HTTP_200_OK)
        self.assertEqual(res_dismiss.data["status"], "Dismissed")

        res_undo = self.client.patch(url, {"status": "New"}, format="json")
        self.assertEqual(res_undo.status_code, status.HTTP_200_OK)
        self.assertEqual(res_undo.data["status"], "New")
