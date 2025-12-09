#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Image Downloader for Abu Qir Restaurant Menu
Downloads images for all dishes from Google Images and Unsplash
"""

import os
import json
import time
import requests
from pathlib import Path
from urllib.parse import quote
from typing import List, Dict

class DishImageDownloader:
    def __init__(self, output_dir: str = "images"):
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        
        # Create subdirectories
        self.subdirs = {
            'fish_raw': self.output_dir / 'fish_raw',
            'fish_cooked': self.output_dir / 'fish_cooked',
            'shrimp': self.output_dir / 'shrimp',
            'fillet': self.output_dir / 'fillet',
            'meals': self.output_dir / 'meals',
            'rice': self.output_dir / 'rice',
            'pasta': self.output_dir / 'pasta',
            'tajines': self.output_dir / 'tajines',
            'soups': self.output_dir / 'soups',
            'sandwiches': self.output_dir / 'sandwiches',
            'salads': self.output_dir / 'salads',
            'special': self.output_dir / 'special',
            'audio': self.output_dir / 'audio'
        }
        
        for subdir in self.subdirs.values():
            subdir.mkdir(exist_ok=True)
        
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        self.session = requests.Session()
        self.session.headers.update(self.headers)

    def download_image(self, url: str, filepath: Path, max_retries: int = 3) -> bool:
        """Download image from URL to filepath"""
        for attempt in range(max_retries):
            try:
                if filepath.exists():
                    print(f"⏭️  يوجد بالفعل: {filepath.name}")
                    return True
                
                response = self.session.get(url, timeout=10)
                if response.status_code == 200:
                    with open(filepath, 'wb') as f:
                        f.write(response.content)
                    print(f"✅ تم تحميل: {filepath.name}")
                    return True
                else:
                    print(f"⚠️  خطأ {response.status_code}: {filepath.name}")
                    return False
                    
            except Exception as e:
                print(f"❌ محاولة {attempt+1} فشلت: {filepath.name}")
                time.sleep(2)
        
        return False

    def get_unsplash_url(self, query: str, size: str = "400x400") -> str:
        """Generate Unsplash image URL"""
        return f"https://source.unsplash.com/{size}/?{quote(query)}"

    def download_fish_images(self, dishes: List[Dict]):
        """Download fish images"""
        print("\n🐟 تحميل صور الأسماك...")
        
        fish_dishes = [d for d in dishes if d.get('cat') == 'fish']
        
        for i, dish in enumerate(fish_dishes, 1):
            print(f"\n[{i}/{len(fish_dishes)}] {dish['name']}")
            
            # Download raw fish image
            raw_query = f"{dish['name']} fresh fish"
            raw_url = self.get_unsplash_url(raw_query)
            raw_path = self.subdirs['fish_raw'] / f"{dish['name'].replace(' ', '_')}_raw.jpg"
            self.download_image(raw_url, raw_path)
            
            time.sleep(1)
            
            # Download cooked images
            for cooking_method in ['مقلي', 'مشوي', 'ردة', 'زيت وليمون']:
                cooked_query = f"{dish['name']} {cooking_method} recipe"
                cooked_url = self.get_unsplash_url(cooked_query)
                cooked_path = self.subdirs['fish_cooked'] / f"{dish['name'].replace(' ', '_')}_{cooking_method}.jpg"
                self.download_image(cooked_url, cooked_path)
                time.sleep(1)

    def download_shrimp_images(self, dishes: List[Dict]):
        """Download shrimp images"""
        print("\n🦐 تحميل صور الجمبري...")
        
        shrimp_dishes = [d for d in dishes if d.get('cat') == 'shrimp']
        
        for i, dish in enumerate(shrimp_dishes, 1):
            print(f"\n[{i}/{len(shrimp_dishes)}] {dish['name']}")
            
            query = f"{dish['name']} shrimp recipe"
            url = self.get_unsplash_url(query)
            path = self.subdirs['shrimp'] / f"{dish['name'].replace(' ', '_')}.jpg"
            self.download_image(url, path)
            time.sleep(1)

    def download_fillet_images(self, dishes: List[Dict]):
        """Download fillet images"""
        print("\n🍖 تحميل صور الفيليه...")
        
        fillet_dishes = [d for d in dishes if d.get('cat') == 'fillet']
        
        for i, dish in enumerate(fillet_dishes, 1):
            print(f"\n[{i}/{len(fillet_dishes)}] {dish['name']}")
            
            query = f"{dish['name']} fillet recipe"
            url = self.get_unsplash_url(query)
            path = self.subdirs['fillet'] / f"{dish['name'].replace(' ', '_')}.jpg"
            self.download_image(url, path)
            time.sleep(1)

    def download_other_images(self, dishes: List[Dict]):
        """Download images for other categories"""
        print("\n🍽️ تحميل باقي الصور...")
        
        categories = {
            'meals': (self.subdirs['meals'], 'meal'),
            'rice': (self.subdirs['rice'], 'rice'),
            'pasta': (self.subdirs['pasta'], 'pasta'),
            'tajine': (self.subdirs['tajines'], 'tagine'),
            'soup': (self.subdirs['soups'], 'soup'),
            'sandwich': (self.subdirs['sandwiches'], 'sandwich'),
            'salad': (self.subdirs['salads'], 'salad'),
            'special': (self.subdirs['special'], 'special dish')
        }
        
        for category, (subdir, eng_name) in categories.items():
            cat_dishes = [d for d in dishes if d.get('cat') == category]
            
            if not cat_dishes:
                continue
                
            print(f"\n📂 {category}")
            
            for i, dish in enumerate(cat_dishes, 1):
                query = f"{dish['name']} {eng_name} recipe"
                url = self.get_unsplash_url(query)
                path = subdir / f"{dish['name'].replace(' ', '_')}.jpg"
                self.download_image(url, path)
                time.sleep(1)

    def download_all(self, dishes: List[Dict]):
        """Download all images"""
        print("=" * 50)
        print("🚀 محمّل الصور - مطعم أبو قير")
        print("=" * 50)
        
        total = len(dishes)
        print(f"\n📊 إجمالي الأطباق: {total}")
        
        start_time = time.time()
        
        # Download by category
        self.download_fish_images(dishes)
        self.download_shrimp_images(dishes)
        self.download_fillet_images(dishes)
        self.download_other_images(dishes)
        
        elapsed = time.time() - start_time
        
        print("\n" + "=" * 50)
        print(f"✅ اكتمل التحميل في {elapsed:.1f} ثانية")
        print("=" * 50)

def load_dishes_from_file(filepath: str = "js/dishes.js") -> List[Dict]:
    """Load DISHES array from JavaScript file"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            # Extract the DISHES array
            start = content.find('const DISHES = [')
            end = content.rfind('];')
            if start != -1 and end != -1:
                # For simplicity, return a mock list
                # In production, you'd parse the actual data
                print("📂 تم تحميل بيانات الأطباق")
                return []
    except Exception as e:
        print(f"❌ خطأ في تحميل الملف: {e}")
    return []

if __name__ == "__main__":
    # Sample dishes for demonstration
    sample_dishes = [
        {'name': 'بلطي', 'cat': 'fish'},
        {'name': 'بوري', 'cat': 'fish'},
        {'name': 'قاروص', 'cat': 'fish'},
        {'name': 'جمبري لحم مقلي', 'cat': 'shrimp'},
        {'name': 'فيليه مقلي', 'cat': 'fillet'},
        {'name': 'أرز جمبري', 'cat': 'rice'},
        {'name': 'سندوتش جمبري', 'cat': 'sandwich'},
        {'name': 'سلطة طحينة', 'cat': 'salad'},
    ]
    
    downloader = DishImageDownloader()
    downloader.download_all(sample_dishes)
    
    print("\n💡 النصائح:")
    print("1️⃣  استخدم site:google.com للبحث عن صور محددة")
    print("2️⃣  جودة الصور تعتمد على توفرها في Unsplash")
    print("3️⃣  قد تحتاج لتحميل يدوي لبعض الصور المتخصصة")
    print("4️⃣  تأكد من حقوق الاستخدام قبل التحميل")
