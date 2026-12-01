// time: O(n)
// Space: O(n)
package main
import "fmt"

func validAnagram(a string , b string) bool{
    if len(a) != len(b) {
        return false
    }
    freq := map[rune]int{}

    for _, c := range a {
		freq[c]++
	}

	for _, c := range b {
		if freq[c] == 0 {
			return false
		}
		freq[c]--
	}
    return  true;
}
func main(){
    name := "mohamed"
    fmt.Printf("%d " , name[0])
    fmt.Printf("%s " , string(name[0]))
    fmt.Printf("%s",name[:2])
    // fmt.Println(validAnagram("aaz", "zza"))
}