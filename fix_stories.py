import os
with open('rotom/views.py', 'r') as f:
    lines = f.readlines()

# Replace line 452 (index 451) with the correct logic
# Note: Using your local logic for the stories view
new_content = [
    "def stories(request):\n",
    "    from rotom.models import Champion, Story\n",
    "    stories = Story.objects.filter(published=True).order_by('order', '-created_at')\n",
    "    content = _page_content('stories')\n",
    "    navbar_content = _page_content('navbar')\n",
    "    return render(request, 'rotom/stories.html', {\n",
    "        'stories': stories,\n",
    "        'content': content,\n",
    "        'navbar_content': navbar_content\n",
    "    })\n"
]

# Find where the stories function starts and ends
start_idx = -1
for i, line in enumerate(lines):
    if 'def stories(request):' in line:
        start_idx = i
        break

if start_idx != -1:
    # Remove the old 2-line function (def and the return redirect)
    del lines[start_idx:start_idx+2]
    # Insert the new multi-line function
    for i, line in enumerate(new_content):
        lines.insert(start_idx + i, line)
    
    with open('rotom/views.py', 'w') as f:
        f.writelines(lines)
    print("Success: Stories view updated!")
else:
    print("Error: Could not find the stories function.")
