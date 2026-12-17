<?php
/**
 * VouchKit Wall of Love — WordPress Shortcode
 * Add to your theme's functions.php or a Code Snippets plugin,
 * then place [vouchkit_wall slug="your-space-slug"] on any page or post.
 * Create a free space slug at https://getvouchkit.cloud.run/app
 */

function vouchkit_wall_shortcode($atts) {
    $a = shortcode_atts(array(
        'slug' => 'your-space-slug',
    ), $atts);

    $slug = preg_replace('/[^a-z0-9-]/', '', strtolower($a['slug']));
    if (empty($slug)) {
        return '';
    }

    wp_enqueue_script(
        'vouchkit-embed',
        'https://getvouchkit.cloud.run/embed.js',
        array(),
        null,
        true
    );

    return '<div data-vouchkit-space="' . esc_attr($slug) . '"></div>';
}
add_shortcode('vouchkit_wall', 'vouchkit_wall_shortcode');
