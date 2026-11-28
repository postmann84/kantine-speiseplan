# Regression: /api/analyze-meal keyword fallback (no OPENAI_API_KEY) + public menu icons
import os
import pytest
import requests

BASE_URL = os.environ.get('TEST_BASE_URL', 'http://localhost:3000').rstrip('/')
VALID_ICONS = {'🐷', '🐔', '🐄', '🐟', '🥗', '🍝', '🥣', '🍽️'}

CASES = [
    ('Jägerschnitzel mit Pilzen', '🐷', 'PORK'),
    ('Seelachsfilet mit Reis', '🐟', 'FISH'),
    ('Spaghetti mit Tomatensoße', '🍝', 'PASTA'),
    ('Bauerneintopf mit Cabanossi', '🥣', 'SOUP'),
    ('Andalusisches Hähnchengulasch', '🐔', 'CHICKEN'),
    ('Überbackene Zucchini mit Käse', '🥗', 'VEGETARIAN'),
    ('Rinderroulade', '🐄', 'BEEF'),
]


@pytest.fixture(scope='module')
def authed():
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/auth/login", json={'password': 'Hagepatt12'})
    if r.status_code != 200:
        pytest.skip(f"login failed {r.status_code}")
    assert 'admin_session' in s.cookies
    return s


def test_analyze_requires_auth():
    r = requests.post(f"{BASE_URL}/api/analyze-meal", json={'mealName': 'Rinderroulade'})
    assert r.status_code == 401


@pytest.mark.parametrize('name,icon,cat', CASES)
def test_analyze_meal_fallback(authed, name, icon, cat):
    r = authed.post(f"{BASE_URL}/api/analyze-meal", json={'mealName': name})
    assert r.status_code == 200, r.text
    d = r.json()
    assert d['icon'] == icon
    assert d['category'] == cat


def test_analyze_meal_unknown_default(authed):
    r = authed.post(f"{BASE_URL}/api/analyze-meal", json={'mealName': 'Xyzabc'})
    assert r.status_code == 200
    assert r.json()['icon'] == '🍽️'


def test_analyze_meal_empty_400(authed):
    r = authed.post(f"{BASE_URL}/api/analyze-meal", json={'mealName': '  '})
    assert r.status_code == 400


def test_public_menu_get():
    r = requests.get(f"{BASE_URL}/api/menu")
    assert r.status_code == 200
    assert isinstance(r.json(), dict)
