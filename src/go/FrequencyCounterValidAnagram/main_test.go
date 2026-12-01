package main

import "testing"

func TestValidAnagram(t *testing.T) {
	// Define the test table
	tests := []struct {
		name     string
		strA     string
		strB     string
		expected bool
	}{
		{
			name:     "Valid anagram",
			strA:     "anagram",
			strB:     "nagaram",
			expected: true,
		},
		{
			name:     "Invalid anagram (different characters)",
			strA:     "rat",
			strB:     "car",
			expected: false,
		},
		{
			name:     "Invalid anagram (same lengths, wrong frequencies)",
			strA:     "aaz",
			strB:     "zza",
			expected: false,
		},
		{
			name:     "Different lengths",
			strA:     "abc",
			strB:     "ab",
			expected: false,
		},
		{
			name:     "Empty strings",
			strA:     "",
			strB:     "",
			expected: true,
		},
		{
			name:     "Unicode characters",
			strA:     "こんにちは",
			strB:     "はにちんこ", // Same Japanese characters reordered
			expected: true,
		},
	}

	// Loop through all test rows
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			actual := validAnagram(tc.strA, tc.strB)
			if actual != tc.expected {
				t.Errorf("validAnagram(%q, %q) = %v; want %v", tc.strA, tc.strB, actual, tc.expected)
			}
		})
	}
}
