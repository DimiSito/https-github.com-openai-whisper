#!/usr/bin/env python3
"""Verification script for Team Management System"""

import json
import os
import re

def verify_files():
    """Verify all required files exist"""
    required_files = ['index.html', 'styles.css', 'app.js', 'data.json', 'README.md']
    missing = []
    for f in required_files:
        if not os.path.exists(f'/workspace/team-management-app/{f}'):
            missing.append(f)
    return len(missing) == 0, missing

def verify_html_structure():
    """Verify HTML has required elements"""
    with open('/workspace/team-management-app/index.html', 'r') as f:
        content = f.read()
    
    checks = {
        'DOCTYPE': '<!DOCTYPE html>' in content,
        'HTML tag': '<html' in content,
        'HEAD tag': '<head>' in content,
        'BODY tag': '<body>' in content,
        'CSS link': 'styles.css' in content,
        'JS script': 'app.js' in content,
        'Dashboard view': 'dashboardView' in content,
        'Feedback view': 'feedbackView' in content,
        'Coaching view': 'coachingView' in content,
        'To-Do view': 'todoView' in content,
        'New Tasks view': 'newTasksView' in content,
        'Modal': 'itemModal' in content,
        'Team selector': 'teamSelect' in content
    }
    return checks

def verify_js_functionality():
    """Verify JavaScript has required functionality"""
    with open('/workspace/team-management-app/app.js', 'r') as f:
        content = f.read()
    
    checks = {
        'TeamManagementApp class': 'class TeamManagementApp' in content,
        'constructor': 'constructor()' in content,
        'init method': 'init()' in content,
        'loadData method': 'loadData()' in content,
        'saveData method': 'saveData()' in content,
        'localStorage usage': 'localStorage' in content,
        'Sample data loader': 'loadSampleData()' in content,
        'Event listeners': 'addEventListener' in content,
        'renderDashboard': 'renderDashboard' in content,
        'renderFeedbackList': 'renderFeedbackList' in content,
        'renderCoachingList': 'renderCoachingList' in content,
        'renderTodoList': 'renderTodoList' in content,
        'renderNewTaskList': 'renderNewTaskList' in content,
        'createItemCard': 'createItemCard' in content,
        'openModal': 'openModal' in content,
        'closeModal': 'closeModal' in content,
        'saveItem': 'saveItem' in content,
        'editItem': 'editItem' in content,
        'deleteItem': 'deleteItem' in content,
        'switchView': 'switchView' in content,
        'generateId': 'generateId' in content,
        'showToast': 'showToast' in content,
        'escapeHtml': 'escapeHtml' in content,
        'App initialization': 'new TeamManagementApp()' in content
    }
    return checks

def verify_css_styling():
    """Verify CSS has required styles"""
    with open('/workspace/team-management-app/styles.css', 'r') as f:
        content = f.read()
    
    checks = {
        'CSS variables': ':root' in content,
        'App container': '.app-container' in content,
        'Sidebar': '.sidebar' in content,
        'Main content': '.main-content' in content,
        'Navigation': '.nav-menu' in content,
        'Item cards': '.item-card' in content,
        'Modal': '.modal' in content,
        'Buttons': '.btn' in content,
        'Badges': '.badge' in content,
        'Priority colors': 'priority-' in content,
        'Responsive design': '@media' in content or 'flex' in content
    }
    return checks

def verify_data_structure():
    """Verify data.json has proper structure"""
    try:
        with open('/workspace/team-management-app/data.json', 'r') as f:
            data = json.load(f)
        
        checks = {
            'Has feedback array': 'feedback' in data and isinstance(data['feedback'], list),
            'Has coaching array': 'coaching' in data and isinstance(data['coaching'], list),
            'Has todo array': 'todo' in data and isinstance(data['todo'], list),
            'Has newTasks array': 'newTasks' in data and isinstance(data['newTasks'], list)
        }
        return checks, None
    except Exception as e:
        return {}, str(e)

def main():
    print("=" * 60)
    print("TEAM MANAGEMENT SYSTEM - VERIFICATION REPORT")
    print("=" * 60)
    
    # File verification
    print("\n1. FILE VERIFICATION")
    print("-" * 40)
    files_ok, missing = verify_files()
    if files_ok:
        print("✓ All required files present")
    else:
        print(f"✗ Missing files: {', '.join(missing)}")
    
    # HTML structure
    print("\n2. HTML STRUCTURE")
    print("-" * 40)
    html_checks = verify_html_structure()
    passed = sum(1 for v in html_checks.values() if v)
    print(f"✓ {passed}/{len(html_checks)} checks passed")
    for check, result in html_checks.items():
        status = "✓" if result else "✗"
        print(f"  {status} {check}")
    
    # JavaScript functionality
    print("\n3. JAVASCRIPT FUNCTIONALITY")
    print("-" * 40)
    js_checks = verify_js_functionality()
    passed = sum(1 for v in js_checks.values() if v)
    print(f"✓ {passed}/{len(js_checks)} checks passed")
    for check, result in js_checks.items():
        status = "✓" if result else "✗"
        print(f"  {status} {check}")
    
    # CSS styling
    print("\n4. CSS STYLING")
    print("-" * 40)
    css_checks = verify_css_styling()
    passed = sum(1 for v in css_checks.values() if v)
    print(f"✓ {passed}/{len(css_checks)} checks passed")
    for check, result in css_checks.items():
        status = "✓" if result else "✗"
        print(f"  {status} {check}")
    
    # Data structure
    print("\n5. DATA STRUCTURE")
    print("-" * 40)
    data_checks, error = verify_data_structure()
    if error:
        print(f"✗ Error: {error}")
    else:
        passed = sum(1 for v in data_checks.values() if v)
        print(f"✓ {passed}/{len(data_checks)} checks passed")
        for check, result in data_checks.items():
            status = "✓" if result else "✗"
            print(f"  {status} {check}")
    
    print("\n" + "=" * 60)
    print("VERIFICATION COMPLETE")
    print("=" * 60)

if __name__ == '__main__':
    main()
