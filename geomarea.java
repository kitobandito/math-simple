public class GeometryArea {

    public static double triangleArea(double base, double height) {
        return 0.5 * base * height;
    }

    public static double squareArea(double side) {
        return side * side;
    }

    public static double rectangleArea(double length, double width) {
        return length * width;
    }

    public static double circleArea(double radius) {
        if (radius < 0) {
            throw new IllegalArgumentException("Radius cannot be negative");
        }

        return Math.PI * radius * radius;
    }

    public static double pentagonArea(double side) {
        return 1.720477 * side * side;
    }

    public static double hexagonArea(double side) {
        return 2.598076 * side * side;
    }

    public static double ellipseArea(double semiMajorAxis, double semiMinorAxis) {
        return Math.PI * semiMajorAxis * semiMinorAxis;
    }

    public static double parallelogramArea(double base, double height) {
        return base * height;
    }

    public static double trapezoidArea(double base1, double base2, double height) {
        return 0.5 * (base1 + base2) * height;
    }

    public static double rhombusArea(double diagonal1, double diagonal2) {
        return 0.5 * diagonal1 * diagonal2;
    }

    public static double octagonArea(double side) {
        return 2 * (1 + Math.sqrt(2)) * side * side;
    }

    public static void main(String[] args) {

    }
}
