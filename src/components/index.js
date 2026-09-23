/*
 * Public framework UI surface.
 *
 * Keep this file application-agnostic. Commerce, authentication and other
 * domain-specific components are exported from their respective plugins.
 */

// DOM primitives
export { default as A } from "./A.js";
export { default as Div } from "./Div.js";
export { default as Heading } from "./Heading.js";
export { default as Img } from "./media/Img.js";
export { default as Link } from "./Link.js";
export { default as Logo } from "./Logo.js";
export { default as Section } from "./Section.js";
export { default as Span } from "./Span.js";
export { default as Ul } from "./Ul.js";

// Buttons
export { default as Button } from "./buttons/Button.js";
export { default as PrimaryButton } from "./buttons/PrimaryButton.js";
export { default as SecondaryButton } from "./buttons/SecondaryButton.js";
export { default as DangerButton } from "./buttons/DangerButton.js";
export { default as GhostButton } from "./buttons/GhostButton.js";
export { default as IconButton } from "./buttons/IconButton.js";
export { default as LinkButton } from "./buttons/LinkButton.js";
export { default as BackButton } from "./buttons/BackButton.js";
export { default as View } from "./buttons/View.js";

// Generic cards
export { default as Card } from "./card/Card.js";
export { CardBody } from "./card/CardBody.js";
export { CardFooter } from "./card/CardFooter.js";
export { CardHeader } from "./card/CardHeader.js";
export { default as CategoryCard } from "./card/CategoryCard.js";
export { default as ContactCard } from "./card/ContactCard.js";
export { default as DetailCard } from "./card/DetailCard.js";
export { default as HeroCard } from "./card/HeroCard.js";
export { default as ProfileCard } from "./card/ProfileCard.js";
export { default as ServiceCard } from "./card/ServiceCard.js";
export { default as StatCard } from "./card/StatCard.js";

// Generic content / feature components
export { default as Detail } from "./common/Detail.js";
export { default as EmptyState } from "./common/EmptyState.js";
export { default as Feature } from "./feature/Feature.js";
export { default as FeatureHeader } from "./feature/FeatureHeader.js";

// Prop-driven product-shaped UI. No fetching or commerce state.
export { default as ProductCard } from "./product/ProductCard.js";
export { default as ProductGrid } from "./product/ProductGrid.js";

// Forms
export { default as Form } from "./form/Form.js";
export { default as Field } from "./form/Field.js";
export { default as FormGrid } from "./form/FormGrid.js";
export { default as FormSection } from "./form/FormSection.js";
export { default as FormFeedback } from "./form/FormFeedback.js";
export { default as Label } from "./form/Label.js";
export { default as Select } from "./form/Select.js";
export { default as ArrayField } from "./form/ArrayField.js";
export { default as Input } from "./form/inputs/Input.js";
export { default as TextInput } from "./form/inputs/TextInput.js";
export { default as PasswordInput } from "./form/inputs/PasswordInput.js";
export { default as TextArea } from "./form/inputs/TextArea.js";
export { default as Checkbox } from "./form/inputs/Checkbox.js";
export { default as CheckboxInput } from "./form/inputs/CheckboxInput.js";
export { default as FileInput } from "./form/inputs/FileInput.js";

// Icons
export { default as Icon } from "./icons/Icon.js";

// Generic lists
export { default as List } from "./list/List.js";
export { default as ListContent } from "./list/ListContent.js";
export { default as ListItem } from "./list/ListItem.js";

// Media
export { default as Avatar } from "./media/Avatar.js";
export { default as Figure } from "./media/Figure.js";
export { default as Gallery } from "./media/Gallery.js";
export { default as MediaControls } from "./media/MediaControls.js";
export { default as Thumbnail } from "./media/Thumbnail.js";
export { default as AudioRecorder } from "./media/AudioRecorder.js";
export { default as VideoRecorder } from "./media/VideoRecorder.js";

// Overlays
export { default as Overlay } from "./overlays/Overlay.js";
export { default as Drawer } from "./overlays/Drawer.js";
export { default as Host } from "./overlays/Host.js";

// Pages / feedback primitives
export { default as Page } from "./page/Page.js";
export { default as PageHeader } from "./page/PageHeader.js";
export { default as PageSubtitle } from "./page/PageSubtitle.js";
export { default as PageTitle } from "./page/PageTitle.js";
export { default as PageLoader } from "./loading/PageLoader.js";

// Typography
export { default as Text } from "./typography/Text.js";
export { default as Title } from "./typography/Title.js";
export { default as Subtitle } from "./typography/Subtitle.js";
export { default as Paragraph } from "./typography/Paragraph.js";
export { default as LabelText } from "./typography/Label.js";
export { default as Badge } from "./typography/Badge.js";
export { default as ProfileName } from "./typography/ProfileName.js";
